export type UserRole = 'user' | 'owner' | 'partner' | 'admin' | 'super_admin';

export interface AuthUser {
  id: string;
  email?: string;
  phone?: string;
  fullName: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

export interface JwtPayload {
  sub: string;
  role: UserRole;
  email?: string;
  fullName: string;
  iat: number;
  exp: number;
}
