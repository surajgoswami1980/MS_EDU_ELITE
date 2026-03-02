import { Body, Controller, Post, Get, UseGuards, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginRequestDto } from './dto/auth.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	// ---------------- LOGIN ----------------
	@Post('login')
	@HttpCode(HttpStatus.OK)
	async login(@Body() dto: LoginRequestDto) {
		const user = await this.authService.validateUser(dto.email, dto.password);

		return this.authService.login(user);
	}

	// ---------------- MY PROFILE ----------------
	@Get('me')
	@UseGuards(AuthGuard('jwt'))
	async getProfile(@Req() req: any) {
		return this.authService.getProfile(req.user.sub);
	}

	// ---------------- REFRESH ----------------
	@Post('refresh')
	@UseGuards(AuthGuard('jwt-refresh'))
	@HttpCode(HttpStatus.OK)
	async refresh(@Req() req: any) {
		return this.authService.refresh(req.user.sub, req.user.refreshToken);
	}

	// ---------------- LOGOUT ----------------
	@Post('logout')
	@UseGuards(AuthGuard('jwt-refresh'))
	@HttpCode(HttpStatus.NO_CONTENT)
	async logout(@Req() req: any) {
		await this.authService.logout(req.user.sub, req.user.refreshToken);
	}
}
