import { Test, TestingModule } from '@nestjs/testing';
import { ExecutionContext, CallHandler, HttpException, HttpStatus } from '@nestjs/common';
import { of, throwError } from 'rxjs';
import { ResponseInterceptor } from './interceptors/response.interceptor';

describe('ResponseInterceptor', () => {
  let interceptor: ResponseInterceptor<any>;
  let mockExecutionContext: ExecutionContext;
  let mockCallHandler: CallHandler;
  let mockResponse: any;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ResponseInterceptor],
    }).compile();

    interceptor = module.get<ResponseInterceptor<any>>(ResponseInterceptor);

    mockResponse = {
      statusCode: 200,
      status: jest.fn().mockReturnThis(),
    };

    mockExecutionContext = {
      switchToHttp: () => ({
        getResponse: () => mockResponse,
        getRequest: () => ({}),
      }),
    } as ExecutionContext;

    mockCallHandler = {
      handle: jest.fn(),
    } as CallHandler;
  });

  it('should be defined', () => {
    expect(interceptor).toBeDefined();
  });

  describe('successful responses', () => {
    it('should format successful response with data and success true', (done) => {
      const mockData = { id: 1, name: 'Test' };
      mockCallHandler.handle = jest.fn(() => of(mockData));
      mockResponse.statusCode = 200;

      interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe({
        next: (result) => {
          expect(result).toEqual({
            data: mockData,
            success: true,
          });
          done();
        },
        error: done,
      });
    });

    it('should set success to true for 2xx status codes', (done) => {
      const mockData = { message: 'Created' };
      mockCallHandler.handle = jest.fn(() => of(mockData));
      mockResponse.statusCode = 201;

      interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe({
        next: (result) => {
          expect(result.success).toBe(true);
          done();
        },
        error: done,
      });
    });
  });

  describe('HttpException errors', () => {
    it('should format HttpException with string message', (done) => {
      const error = new HttpException('Not found', HttpStatus.NOT_FOUND);
      mockCallHandler.handle = jest.fn(() => throwError(() => error));

      interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe({
        next: () => done(new Error('Should have thrown')),
        error: (err) => {
          expect(err).toBeInstanceOf(HttpException);
          const response = err.getResponse() as any;
          expect(response).toEqual({
            data: null,
            success: false,
            statusCode: HttpStatus.NOT_FOUND,
            message: 'Not found',
          });
          expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
          done();
        },
      });
    });

    it('should format HttpException with object response', (done) => {
      const errorResponse = {
        message: 'Validation failed',
        errors: ['field1 is required'],
      };
      const error = new HttpException(errorResponse, HttpStatus.BAD_REQUEST);
      mockCallHandler.handle = jest.fn(() => throwError(() => error));

      interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe({
        next: () => done(new Error('Should have thrown')),
        error: (err) => {
          const response = err.getResponse() as any;
          expect(response.data).toBe(null);
          expect(response.success).toBe(false);
          expect(response.statusCode).toBe(HttpStatus.BAD_REQUEST);
          expect(response.message).toBe('Validation failed');
          expect(response.errors).toEqual(['field1 is required']);
          done();
        },
      });
    });

    it('should handle UnauthorizedException', (done) => {
      const error = new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
      mockCallHandler.handle = jest.fn(() => throwError(() => error));

      interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe({
        next: () => done(new Error('Should have thrown')),
        error: (err) => {
          const response = err.getResponse() as any;
          expect(response.statusCode).toBe(HttpStatus.UNAUTHORIZED);
          expect(response.message).toBe('Unauthorized');
          done();
        },
      });
    });
  });

  describe('non-HTTP exceptions', () => {
    it('should format generic errors as 500 Internal Server Error', (done) => {
      const error = new Error('Something went wrong');
      mockCallHandler.handle = jest.fn(() => throwError(() => error));

      interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe({
        next: () => done(new Error('Should have thrown')),
        error: (err) => {
          expect(err).toBeInstanceOf(HttpException);
          const response = err.getResponse() as any;
          expect(response).toEqual({
            data: null,
            success: false,
            statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Something went wrong',
          });
          expect(mockResponse.status).toHaveBeenCalledWith(
            HttpStatus.INTERNAL_SERVER_ERROR,
          );
          done();
        },
      });
    });

    it('should handle errors without message', (done) => {
      const error = new Error();
      mockCallHandler.handle = jest.fn(() => throwError(() => error));

      interceptor.intercept(mockExecutionContext, mockCallHandler).subscribe({
        next: () => done(new Error('Should have thrown')),
        error: (err) => {
          const response = err.getResponse() as any;
          expect(response.message).toBe('Internal server error');
          expect(response.statusCode).toBe(HttpStatus.INTERNAL_SERVER_ERROR);
          done();
        },
      });
    });
  });
});



