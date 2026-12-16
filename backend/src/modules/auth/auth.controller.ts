import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { JwtPayload } from './auth.types';
import { CurrentUser } from './decorators/current-user.decorator';
import { LoginDto, RegisterDto, SendOtpDto, VerifyOtpDto } from './dto/auth.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RolesGuard } from './guards/roles.guard';
import { Roles } from './decorators/roles.decorator';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new BharatBN user (non-AI deterministic auth)' })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Authenticate with email/phone and password' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('send-otp')
  @ApiOperation({ summary: 'Send a 6-digit verification OTP to email or phone' })
  sendOtp(@Body() dto: SendOtpDto) {
    return this.authService.sendOtp(dto.identifier);
  }

  @Post('verify-otp')
  @ApiOperation({ summary: 'Verify a 6-digit OTP code' })
  verifyOtp(@Body() dto: VerifyOtpDto) {
    return this.authService.verifyOtp(dto.identifier, dto.otp);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current authenticated user profile & role' })
  me(@CurrentUser() user: JwtPayload) {
    return this.authService.getMe(user.sub);
  }

  @Get('users')
  @ApiOperation({ summary: 'List all registered users for admin' })
  listUsers() {
    return this.authService.listUsers();
  }

  @Post('send-decision-email')
  @ApiOperation({ summary: 'Send approval or rejection email to user/business via Resend' })
  sendDecisionEmail(
    @Body()
    body: {
      email: string;
      name: string;
      entityType: 'business' | 'person';
      decision: 'approved' | 'rejected';
      reason?: string;
    },
  ) {
    return this.authService.sendDecisionEmail(body);
  }

  @Delete('users/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'super_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Admin: delete a user by id' })
  deleteUser(@Param('id') id: string) {
    return this.authService.deleteUser(id);
  }
}
