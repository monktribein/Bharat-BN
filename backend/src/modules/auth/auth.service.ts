import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as crypto from 'crypto';
import Redis from 'ioredis';
import * as nodemailer from 'nodemailer';
import { v4 as uuidv4 } from 'uuid';
import { DatabaseService } from '../../database/database.service';
import { AuthUser, JwtPayload, UserRole } from './auth.types';
import { LoginDto, RegisterDto } from './dto/auth.dto';

interface StoredUser extends AuthUser {
  passwordHash: string;
}

interface OtpRecord {
  otpHash: string;
  expiresAt: number;
}

@Injectable()
export class AuthService {
  private readonly memoryUsers = new Map<string, StoredUser>();
  private readonly otpStore = new Map<string, OtpRecord>();
  private readonly jwtSecret: string;
  private redis: Redis | null = null;

  constructor(private readonly db: DatabaseService) {
    this.jwtSecret =
      process.env.JWT_SECRET || 'bharatbn-dev-jwt-secret-change-in-production';
    try {
      this.redis = new Redis({
        host: process.env.REDIS_HOST || '127.0.0.1',
        port: Number(process.env.REDIS_PORT || 6379),
        password: process.env.REDIS_PASSWORD || undefined,
        lazyConnect: true,
        maxRetriesPerRequest: 1,
      });
      this.redis.on('error', () => {
        // Fallback to in-memory otpStore if Redis is unavailable
      });
    } catch {
      this.redis = null;
    }
  }

  private async setOtpRecord(identifier: string, record: OtpRecord): Promise<void> {
    this.otpStore.set(identifier, record);
    if (this.redis) {
      try {
        await this.redis.set(`otp:${identifier}`, JSON.stringify(record), 'EX', 300);
      } catch {}
    }
  }

  private async getOtpRecord(identifier: string): Promise<OtpRecord | undefined> {
    if (this.redis) {
      try {
        const raw = await this.redis.get(`otp:${identifier}`);
        if (raw) return JSON.parse(raw) as OtpRecord;
      } catch {}
    }
    return this.otpStore.get(identifier);
  }

  private async deleteOtpRecord(identifier: string): Promise<void> {
    this.otpStore.delete(identifier);
    if (this.redis) {
      try {
        await this.redis.del(`otp:${identifier}`);
      } catch {}
    }
  }

  private hashPassword(password: string): string {
    const salt = crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derived}`;
  }

  private verifyPassword(password: string, storedHash: string): boolean {
    const [salt, keyHex] = storedHash.split(':');
    if (!salt || !keyHex) return false;
    const keyBuf = Buffer.from(keyHex, 'hex');
    const derivedBuf = crypto.scryptSync(password, salt, 64);
    if (keyBuf.length !== derivedBuf.length) return false;
    return crypto.timingSafeEqual(keyBuf, derivedBuf);
  }

  private base64UrlEncode(input: string | Buffer): string {
    return Buffer.from(input)
      .toString('base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  }

  private base64UrlDecode(input: string): string {
    const pad = input.length % 4 === 0 ? '' : '='.repeat(4 - (input.length % 4));
    const b64 = input.replace(/-/g, '+').replace(/_/g, '/') + pad;
    return Buffer.from(b64, 'base64').toString('utf8');
  }

  signToken(user: AuthUser): string {
    const now = Math.floor(Date.now() / 1000);
    const payload: JwtPayload = {
      sub: user.id,
      role: user.role,
      email: user.email,
      fullName: user.fullName,
      iat: now,
      exp: now + 60 * 60 * 24 * 7, // 7 days
    };
    const header = this.base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const body = this.base64UrlEncode(JSON.stringify(payload));
    const sig = this.base64UrlEncode(
      crypto.createHmac('sha256', this.jwtSecret).update(`${header}.${body}`).digest(),
    );
    return `${header}.${body}.${sig}`;
  }

  verifyToken(token: string): JwtPayload {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new UnauthorizedException('Invalid token format');
    }
    const [header, body, sig] = parts;
    const expectedSig = this.base64UrlEncode(
      crypto.createHmac('sha256', this.jwtSecret).update(`${header}.${body}`).digest(),
    );
    const sigBuf = Buffer.from(sig);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      throw new UnauthorizedException('Invalid token signature');
    }

    const payload = JSON.parse(this.base64UrlDecode(body)) as JwtPayload;
    if (payload.exp < Math.floor(Date.now() / 1000)) {
      throw new UnauthorizedException('Token expired');
    }
    return payload;
  }

  private sanitizeUser(u: StoredUser): AuthUser {
    const { passwordHash: _, ...safe } = u;
    return safe;
  }

  async register(dto: RegisterDto): Promise<{ user: AuthUser; accessToken: string }> {
    const email = dto.email?.trim().toLowerCase();
    const phone = dto.phone?.trim();
    if (!email && !phone) {
      throw new BadRequestException('Either email or phone is required');
    }

    const role: UserRole = dto.role || 'owner';
    const passwordHash = this.hashPassword(dto.password);
    const supabase = this.db.getSupabase();

    if (supabase) {
      if (email) {
        const { data: existingEmail } = await supabase
          .from('users')
          .select('id')
          .eq('email', email)
          .maybeSingle();
        if (existingEmail) throw new ConflictException('Email already registered');
      }
      if (phone) {
        const { data: existingPhone } = await supabase
          .from('users')
          .select('id')
          .eq('phone', phone)
          .maybeSingle();
        if (existingPhone) throw new ConflictException('Phone already registered');
      }

      const { data, error } = await supabase
        .from('users')
        .insert({
          email: email || null,
          phone: phone || null,
          full_name: dto.fullName.trim(),
          password_hash: passwordHash,
          role,
        })
        .select('id, email, phone, full_name, role, is_active, created_at')
        .single();

      if (error) {
        throw new BadRequestException(error.message);
      }

      const user: AuthUser = {
        id: data.id,
        email: data.email || undefined,
        phone: data.phone || undefined,
        fullName: data.full_name,
        role: data.role,
        isActive: data.is_active,
        createdAt: data.created_at,
      };
      return { user, accessToken: this.signToken(user) };
    }

    for (const existing of this.memoryUsers.values()) {
      if (email && existing.email === email) {
        throw new ConflictException('Email already registered');
      }
      if (phone && existing.phone === phone) {
        throw new ConflictException('Phone already registered');
      }
    }

    const newUser: StoredUser = {
      id: uuidv4(),
      email,
      phone,
      fullName: dto.fullName.trim(),
      role,
      isActive: true,
      createdAt: new Date().toISOString(),
      passwordHash,
    };
    this.memoryUsers.set(newUser.id, newUser);
    const safeUser = this.sanitizeUser(newUser);
    return { user: safeUser, accessToken: this.signToken(safeUser) };
  }

  async login(dto: LoginDto): Promise<{ user: AuthUser; accessToken: string }> {
    const identifier = dto.identifier.trim().toLowerCase();
    const supabase = this.db.getSupabase();

    if (supabase) {
      const column = identifier.includes('@') ? 'email' : 'phone';
      const { data } = await supabase
        .from('users')
        .select('id, email, phone, full_name, password_hash, role, is_active, created_at')
        .eq(column, identifier)
        .maybeSingle();

      if (!data || !this.verifyPassword(dto.password, data.password_hash)) {
        throw new UnauthorizedException('Invalid credentials');
      }
      if (!data.is_active) {
        throw new UnauthorizedException('Account is suspended');
      }

      const user: AuthUser = {
        id: data.id,
        email: data.email || undefined,
        phone: data.phone || undefined,
        fullName: data.full_name,
        role: data.role,
        isActive: data.is_active,
        createdAt: data.created_at,
      };
      return { user, accessToken: this.signToken(user) };
    }

    const found = Array.from(this.memoryUsers.values()).find(
      (u) => u.email === identifier || u.phone === identifier,
    );
    if (!found || !this.verifyPassword(dto.password, found.passwordHash)) {
      throw new UnauthorizedException('Invalid credentials');
    }
    if (!found.isActive) {
      throw new UnauthorizedException('Account is suspended');
    }

    const safeUser = this.sanitizeUser(found);
    return { user: safeUser, accessToken: this.signToken(safeUser) };
  }

  async getMe(userId: string): Promise<AuthUser> {
    const supabase = this.db.getSupabase();
    if (supabase) {
      const { data } = await supabase
        .from('users')
        .select('id, email, phone, full_name, role, is_active, created_at')
        .eq('id', userId)
        .maybeSingle();
      if (!data) throw new UnauthorizedException('User not found');
      return {
        id: data.id,
        email: data.email || undefined,
        phone: data.phone || undefined,
        fullName: data.full_name,
        role: data.role,
        isActive: data.is_active,
        createdAt: data.created_at,
      };
    }

    const found = this.memoryUsers.get(userId);
    if (!found) throw new UnauthorizedException('User not found');
    return this.sanitizeUser(found);
  }

  async sendOtp(identifierRaw: string): Promise<{
    sent: boolean;
    delivered: boolean;
    channel: 'email' | 'sms';
    expiresInSeconds: number;
    devOtp?: string;
  }> {
    const identifier = identifierRaw.trim().toLowerCase();
    const otp = String(crypto.randomInt(100000, 999999));
    const otpHash = crypto.createHash('sha256').update(`${identifier}:${otp}`).digest('hex');
    await this.setOtpRecord(identifier, {
      otpHash,
      expiresAt: Date.now() + 5 * 60 * 1000,
    });

    const isEmail = identifier.includes('@');
    let delivered = false;

    if (isEmail && process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: Number(process.env.SMTP_PORT || 465),
          secure: Number(process.env.SMTP_PORT || 465) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });
        await transporter.sendMail({
          from: process.env.OTP_FROM_EMAIL || `BharatBN <${process.env.SMTP_USER}>`,
          to: identifier,
          subject: 'Your BharatBN Verification OTP',
          html: `<div style="font-family:sans-serif;padding:16px"><h2>BharatBN Email Verification</h2><p>Your 6-digit verification OTP is:</p><p style="font-size:28px;font-weight:bold;letter-spacing:4px;color:#F95700">${otp}</p><p>This code expires in 5 minutes.</p></div>`,
        });
        delivered = true;
      } catch (err) {
        console.error('[BharatBN OTP] SMTP send failed:', err);
        delivered = false;
      }
    } else if (isEmail && process.env.RESEND_API_KEY) {
      try {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.OTP_FROM_EMAIL || 'BharatBN <no-reply@bharatbn.com>',
            to: [identifier],
            subject: 'Your BharatBN Verification OTP',
            html: `<p>Your BharatBN verification code is <strong>${otp}</strong>. It expires in 5 minutes.</p>`,
          }),
        });
        delivered = res.ok;
      } catch {
        delivered = false;
      }
    }

    if (!delivered) {
      console.log(`[BharatBN OTP] Code for ${identifier}: ${otp}`);
    }

    return {
      sent: true,
      delivered,
      channel: isEmail ? 'email' : 'sms',
      expiresInSeconds: 300,
      ...(process.env.NODE_ENV !== 'production' && !delivered ? { devOtp: otp } : {}),
    };
  }

  async verifyOtp(identifierRaw: string, otpRaw: string): Promise<{ verified: boolean }> {
    const identifier = identifierRaw.trim().toLowerCase();
    const record = await this.getOtpRecord(identifier);
    if (!record) {
      throw new BadRequestException('No OTP requested for this email/phone');
    }
    if (Date.now() > record.expiresAt) {
      await this.deleteOtpRecord(identifier);
      throw new BadRequestException('OTP expired. Please request a new one.');
    }

    const candidateHash = crypto
      .createHash('sha256')
      .update(`${identifier}:${otpRaw.trim()}`)
      .digest('hex');
    if (candidateHash !== record.otpHash) {
      throw new BadRequestException('Invalid OTP code');
    }

    await this.deleteOtpRecord(identifier);
    return { verified: true };
  }

  async listUsers(): Promise<AuthUser[]> {
    const supabase = this.db.getSupabase();
    if (supabase) {
      const { data } = await supabase
        .from('users')
        .select('id, email, phone, full_name, role, is_active, created_at')
        .order('created_at', { ascending: false })
        .limit(200);
      if (Array.isArray(data)) {
        return data.map((row: any) => ({
          id: row.id,
          email: row.email || undefined,
          phone: row.phone || undefined,
          fullName: row.full_name,
          role: row.role,
          isActive: row.is_active,
          createdAt: row.created_at,
        }));
      }
    }
    return Array.from(this.memoryUsers.values());
  }

  async sendDecisionEmail(payload: {
    email: string;
    name: string;
    entityType: string;
    decision: 'approved' | 'rejected';
    reason?: string;
  }): Promise<{ sent: boolean }> {
    const to = (payload.email || '').trim();
    if (!to || !to.includes('@')) {
      return { sent: false };
    }

    const isApproved = payload.decision === 'approved';
    const typeMap: Record<string, string> = {
      business: 'Business Listing',
      person: 'Personal Profile',
      temple: 'Temple / Ashram Profile',
      association: 'NGO / Association Profile',
      institution: 'Institution Profile',
      government: 'Government Profile',
    };
    const label = typeMap[String(payload.entityType || '').toLowerCase()] || 'BharatBN Profile';
    const subject = isApproved
      ? `Your BharatBN ${label} Has Been Approved!`
      : `Update on Your BharatBN ${label} Request`;

    const html = isApproved
      ? `<div style="font-family:sans-serif;padding:24px;max-width:560px;margin:auto;border:1px solid #e2e8f0;border-radius:12px">
          <h2 style="color:#0f172a;margin-bottom:8px">Congratulations, ${payload.name}!</h2>
          <p style="color:#334155;font-size:14px;line-height:1.6">Your BharatBN <strong>${label}</strong> has been <strong>approved</strong> and verified with the Official BharatBN Checkmark.</p>
          <p style="color:#334155;font-size:14px;line-height:1.6">You can now manage your profile and updates directly from your BharatBN Dashboard.</p>
          <p style="margin-top:20px;font-size:12px;color:#64748b">— Team BharatBN (bharatbn.com)</p>
        </div>`
      : `<div style="font-family:sans-serif;padding:24px;max-width:560px;margin:auto;border:1px solid #e2e8f0;border-radius:12px">
          <h2 style="color:#0f172a;margin-bottom:8px">Update on Your BharatBN ${label}</h2>
          <p style="color:#334155;font-size:14px;line-height:1.6">Hello ${payload.name}, your BharatBN <strong>${label}</strong> request was <strong>not approved</strong> at this time.</p>
          <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:12px;margin:16px 0">
            <p style="margin:0;color:#991b1b;font-size:13px"><strong>Reason:</strong> ${payload.reason || 'Verification details did not meet BharatBN guidelines.'}</p>
          </div>
          <p style="color:#334155;font-size:14px;line-height:1.6">Please update your details from your dashboard and click <strong>Request Approval Again</strong> to resubmit for verification.</p>
          <p style="margin-top:20px;font-size:12px;color:#64748b">— Team BharatBN (bharatbn.com)</p>
        </div>`;

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: Number(process.env.SMTP_PORT || 465),
          secure: Number(process.env.SMTP_PORT || 465) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });
        await transporter.sendMail({
          from: process.env.OTP_FROM_EMAIL || `BharatBN <${process.env.SMTP_USER}>`,
          to,
          subject,
          html,
        });
        return { sent: true };
      } catch (err) {
        console.error('[BharatBN DecisionEmail] SMTP send failed:', err);
      }
    }

    if (process.env.RESEND_API_KEY) {
      try {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.OTP_FROM_EMAIL || 'BharatBN <no-reply@bharatbn.com>',
            to: [to],
            subject,
            html,
          }),
        });
        return { sent: res.ok };
      } catch {
        return { sent: false };
      }
    }

    return { sent: false };
  }

  async sendAccountDeletedEmail(email: string, name?: string): Promise<{ sent: boolean }> {
    const to = (email || '').trim();
    if (!to || !to.includes('@')) {
      return { sent: false };
    }
    const displayName = (name || 'User').trim();
    const subject = 'Your BharatBN Account Has Been Deleted';
    const html = `<div style="font-family:sans-serif;padding:24px;max-width:560px;margin:auto;border:1px solid #e2e8f0;border-radius:12px">
      <h2 style="color:#b91c1c;margin-bottom:8px">Account Deleted by Admin</h2>
      <p style="color:#334155;font-size:14px;line-height:1.6">Hello ${displayName},</p>
      <p style="color:#334155;font-size:14px;line-height:1.6">Your BharatBN account (<strong>${to}</strong>) has been <strong>deleted by the administrator</strong>.</p>
      <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:12px;margin:16px 0">
        <p style="margin:0;color:#991b1b;font-size:13px">If you believe this was a mistake or would like to restore your account, please contact our support team at <a href="mailto:support@bharatbn.com" style="color:#b91c1c;font-weight:bold">support@bharatbn.com</a>.</p>
      </div>
      <p style="margin-top:20px;font-size:12px;color:#64748b">— Team BharatBN (bharatbn.com)</p>
    </div>`;

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: Number(process.env.SMTP_PORT || 465),
          secure: Number(process.env.SMTP_PORT || 465) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });
        await transporter.sendMail({
          from: process.env.OTP_FROM_EMAIL || `BharatBN <${process.env.SMTP_USER}>`,
          to,
          subject,
          html,
        });
        return { sent: true };
      } catch (err) {
        console.error('[BharatBN DeleteUser] SMTP send failed:', err);
      }
    }

    if (process.env.RESEND_API_KEY) {
      try {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.OTP_FROM_EMAIL || 'BharatBN <no-reply@bharatbn.com>',
            to: [to],
            subject,
            html,
          }),
        });
        return { sent: res.ok };
      } catch {
        return { sent: false };
      }
    }

    return { sent: false };
  }

  async deleteUser(id: string) {
    let targetEmail = '';
    let targetName = '';

    const supabase = this.db.getSupabase();
    if (supabase) {
      const { data: user } = await supabase
        .from('users')
        .select('id, email, full_name')
        .eq('id', id)
        .maybeSingle();
      if (user) {
        targetEmail = user.email || '';
        targetName = user.full_name || '';
      }
      await supabase.from('users').delete().eq('id', id);
    }

    for (const [key, memUser] of this.memoryUsers.entries()) {
      if (memUser.id === id) {
        if (!targetEmail) targetEmail = memUser.email || '';
        if (!targetName) targetName = memUser.fullName || '';
        this.memoryUsers.delete(key);
      }
    }

    const emailResult = targetEmail
      ? await this.sendAccountDeletedEmail(targetEmail, targetName)
      : { sent: false };

    return { deleted: true, id, emailSent: emailResult.sent };
  }
}
