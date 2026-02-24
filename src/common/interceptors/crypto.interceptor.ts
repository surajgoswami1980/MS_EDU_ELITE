import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { encrypt } from '../helpers/crypto.helper';
import { ResponseCodes } from '../providers/response-codes.provider';

@Injectable()
export class CryptoInterceptor implements NestInterceptor {
	intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
		return next.handle().pipe(
			map((data) => {
				// console.log('respdata',data);
				// console.log('data.resKey',ResponseCodes[data.resKey].message);
				let statusCode = true;
				if (data.status == true) {
					statusCode = true;
				}
				if (!data.resKey) {
					data.resKey = 'DEFAULT';
				}
				const response = {
					success: statusCode,
					responseCode: ResponseCodes[data.resKey].code,
					message: ResponseCodes[data.resKey].message ?? 'Error',
					data: data.data ?? [],
				};
				return response; //encrypt(JSON.stringify(response));
			}),
		);
	}
}

/* ---------- NEW ---------- */
@Injectable()
export class HeaderConstantsInterceptor implements NestInterceptor {
	intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
		const req = context.switchToHttp().getRequest();
		// console.log(req);
		// Skip health check route
		if (req.method === 'GET' && req.url === '/health') {
			return next.handle();
		}
		// const headers = ['student_id', 'token', 'user_id', 'platform', 'version'];
		const headers = ['student_id', 'token', 'user_id', 'version'];
		console.log('sdfsdfsdfs');
		headers.forEach((h) => {
			const key = h.toUpperCase();
			const raw = req.headers[h] ?? req.headers[h.toLowerCase()];
			const value = raw === 'null' || !raw ? '' : Array.isArray(raw) ? raw[0] : raw;
			console.log(key, '-', value);
			// 1. validate: every header EXCEPT token must be present & non-empty
			if (h !== 'token' && !value) {
				// throw new BadRequestException(`Missing required header: ${h}`);
			}

			// 2. push into body + global (same as before)
			if (!req.body) req.body = {};
			req.body[h] = value;
			(global as any)[key] = value;
		});
		return next.handle();
	}
}
