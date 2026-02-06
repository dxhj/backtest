import { Injectable, NestInterceptor, ExecutionContext, CallHandler, HttpException, HttpStatus } from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const response = context.switchToHttp().getResponse();
    
    return next.handle().pipe(
      map((data) => ({
        data,
        // success é true se o status code está entre 200 e 299
        success: response.statusCode >= 200 && response.statusCode < 300,
        // statusCode: response.statusCode,
        // message: null,
      })),
      catchError((error) => {
        if (error instanceof HttpException) {
          const status = error.getStatus();
          const errorResponse = error.getResponse();
          
          // Format the error response consistently
          const formattedError = {
            data: null,
            success: false,
            statusCode: status,
            message: typeof errorResponse === 'string' 
              ? errorResponse 
              : (errorResponse as any)?.message || error.message || 'An error occurred',
            ...(typeof errorResponse === 'object' && errorResponse !== null && !(errorResponse instanceof Array)
              ? { ...errorResponse }
              : {}),
          };
          
          // Set the HTTP status code
          response.status(status);
          
          // Return the formatted error as an Observable
          return throwError(() => new HttpException(formattedError, status));
        }
        
        // For non-HTTP exceptions, re-throw as internal server error
        const formattedError = {
          data: null,
          success: false,
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
          message: error.message || 'Internal server error',
        };
        
        response.status(HttpStatus.INTERNAL_SERVER_ERROR);
        return throwError(() => new HttpException(formattedError, HttpStatus.INTERNAL_SERVER_ERROR));
      }),
    );
  }
}