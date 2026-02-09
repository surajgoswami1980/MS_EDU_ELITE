import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    let status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message = 'Something went wrong';
    let data: any = [];

    // Extract validation or internal error messages
    if (exception.response && Array.isArray(exception.response.message)) {
      message = exception.response.message.join(', ');
    } else if (exception.response && exception.response.message) {
      message = exception.response.message;
    } else if (exception.message) {
      message = exception.message;
    }

    const result = {
      success: false,
      responseCode:  status,
      message: message,
      data,
    };

    response.status(status).json(result);
  }
}
