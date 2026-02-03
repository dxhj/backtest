import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => ({
        data,
        // success é true se o status code está entre 200 e 299
        success: context.switchToHttp().getResponse().statusCode >= 200 && context.switchToHttp().getResponse().statusCode < 300,
        // statusCode: context.switchToHttp().getResponse().statusCode,
        // message: null,
      })),
    );
  }
}