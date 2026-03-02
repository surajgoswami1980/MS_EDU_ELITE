import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class PermissionGuard implements CanActivate {
	constructor(private reflector: Reflector) {}

	canActivate(context: ExecutionContext): boolean {
		const requiredPermissions = this.reflector.get<string[]>('permissions', context.getHandler());

		if (!requiredPermissions) return true;

		const request = context.switchToHttp().getRequest();
		const user = request.user;

		if (!user) throw new UnauthorizedException();

		return requiredPermissions.every((permission) => user.permissions.includes(permission));
	}
}
