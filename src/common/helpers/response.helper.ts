import { Response } from 'express';
import { encrypt } from '../helpers/crypto.helper'; 


export interface ApiResponse<T = any> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
}

export function sendResponse<T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200,
): Response {
  const body: ApiResponse<T> = {
    success: true,
    statusCode,
    message,
    data,
  };
  console.log('Response body:', body);
  // 2. Ensure we have something serialisable
  // const jsonStr = JSON.stringify(body);
  // if (jsonStr === undefined) {
  //   // Should never happen, but keeps the compiler happy
  //   throw new Error('Unable to serialise response payload');
  // }
  // const encrypted = encrypt(jsonStr);
  return res.status(statusCode).json(body);
}