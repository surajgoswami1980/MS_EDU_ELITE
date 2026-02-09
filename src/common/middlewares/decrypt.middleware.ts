// decrypt.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { decrypt } from '../helpers/crypto.helper';

@Injectable()
export class DecryptMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // console.log('reqreqreq',req);
    if (req.method === 'GET' && req.url==='/health') return next();
    // If req.body is already an object, pass it directly
    if (req.body && typeof req.body === 'object') {   //  && Object.keys(req.body).length > 0
      return next();
    }

    let data = '';
    req.setEncoding('utf8');

    req.on('data', (chunk) => (data += chunk));

    req.on('end', () => {
      if (!data) {
        req.body = {};
        return next();
      }

      // If the incoming data is already a JSON string, parse it directly
      if (data.trim().startsWith('{') && data.trim().endsWith('}')) {
        try {
          req.body = JSON.parse(data);
        } catch (err) {
          console.error('Failed to parse JSON body:', err);
          req.body = {};
        }
        return next();
      }

      // Otherwise, treat it as an encrypted string
      try {
        const decrypted = decrypt(data);
        try {
          req.body = JSON.parse(decrypted);
        } catch (err) {
          console.error('Failed to parse decrypted payload:', err);
          req.body = {};
        }
      } catch (err) {
        console.error('Decryption failed:', err);
        req.body = {};
      }

      next();
    });
  
  }

}
