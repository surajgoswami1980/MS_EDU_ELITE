import { Injectable, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from './entities/user.entity';
import { RefreshToken } from './entities/refresh-token.entity';

@Injectable()
export class AuthService {
	constructor(
		private readonly jwtService: JwtService,

		@InjectRepository(User)
		private readonly userRepo: Repository<User>,

		@InjectRepository(RefreshToken)
		private readonly refreshRepo: Repository<RefreshToken>,
	) {}

	// ---------------- VALIDATE USER ----------------
	async validateUser(email: string, password: string) {
		const user = await this.userRepo.findOne({
			where: { email },
			relations: ['role', 'role.permissions'],
		});

		if (!user) throw new UnauthorizedException('Invalid credentials');

		const match = await bcrypt.compare(password, user.password);
		if (!match) throw new UnauthorizedException('Invalid credentials');

		return user;
	}

	// ---------------- LOGIN ----------------
	async login(user: User) {
		return this.generateTokens(user);
	}

	// ---------------- GENERATE TOKENS ----------------
	private async generateTokens(user: User) {
		const permissions = user.role?.permissions?.map((p) => p.name) || [];

		const payload = {
			sub: user.id,
			schoolId: user.school_id,
			roleId: user.role?.id,
			permissions,
		};

		const accessToken = this.jwtService.sign(payload, {
			expiresIn: '15m',
		});

		const refreshToken = this.jwtService.sign({ sub: user.id, type: 'refresh' }, { expiresIn: '7d' });

		// save refresh token in DB
		await this.refreshRepo.save({
			userId: user.id,
			token: refreshToken,
		});

		return {
			accessToken,
			refreshToken,
		};
	}

	// ---------------- REFRESH ----------------
	async refresh(userId: number, token: string) {
		const existing = await this.refreshRepo.findOne({
			where: { userId, token },
		});

		if (!existing) throw new UnauthorizedException('Invalid refresh token');

		const user = await this.userRepo.findOne({
			where: { id: userId },
			relations: ['role', 'role.permissions'],
		});

		if (!user) throw new NotFoundException('User not found');

		// delete old token (rotation)
		await this.refreshRepo.delete({ id: existing.id });

		return this.generateTokens(user);
	}

	// ---------------- LOGOUT ----------------
	async logout(userId: number, token: string) {
		await this.refreshRepo.delete({ userId, token });
	}

	// ---------------- PROFILE ----------------
	async getProfile(userId: number) {
		return this.userRepo.findOne({
			where: { id: userId },
			relations: ['role'],
		});
	}
}
