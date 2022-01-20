import {
  Catch,
  ExceptionFilter,
  HttpException,
  InternalServerErrorException,
} from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception) {
    return exception instanceof HttpException
      ? exception
      : new InternalServerErrorException();
  }
}
