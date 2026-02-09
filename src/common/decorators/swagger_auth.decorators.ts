import { applyDecorators, } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { ResponseCodes } from 'src/common/providers/response-codes.provider'

/**
 * Reusable decorator for login endpoint
 */
export function ApiDocs(summary: string, responseKeys: string[], dto?: any) {
  const decorators = [
    ApiOperation({ summary }),
    ...responseKeys.map(key => ApiResponse(ResponseCodes[key])).filter(Boolean),
  ];
  if (dto) {
    decorators.push(ApiBody({ type: dto }));
  }
  return applyDecorators(...decorators);
}


