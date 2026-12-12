/**
 * PrismaExceptionFilter
 *
 * Catches Prisma errors that services do not handle themselves and converts
 * them to normal HTTP errors with the same JSON shape as Nest:
 * { statusCode, message: [string], error }.
 */
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import type { Response } from 'express';

const ERROR_NAMES: Record<number, string> = {
  [HttpStatus.BAD_REQUEST]: 'Bad Request',
  [HttpStatus.NOT_FOUND]: 'Not Found',
  [HttpStatus.CONFLICT]: 'Conflict',
  [HttpStatus.INTERNAL_SERVER_ERROR]: 'Internal Server Error',
};

// Turns Prisma errors into the same JSON shape Nest uses for HttpExceptions:
// { statusCode, message: [...], error }
@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const { status, message } = this.mapError(exception);

    response.status(status).json({
      statusCode: status,
      message: [message],
      error: ERROR_NAMES[status] ?? 'Error',
    });
  }

  private mapError(exception: Prisma.PrismaClientKnownRequestError): {
    status: number;
    message: string;
  } {
    switch (exception.code) {
      // P2002: unique constraint, e.g. an email or table number already exists.
      case 'P2002': {
        const rawTarget: unknown = exception.meta?.target;
        const target = Array.isArray(rawTarget)
          ? rawTarget.join(', ')
          : typeof rawTarget === 'string'
            ? rawTarget
            : 'field';
        return {
          status: HttpStatus.CONFLICT,
          message: `A record with this ${target} already exists`,
        };
      }
      // P2025: update/delete was asked for a row that does not exist.
      case 'P2025':
        return { status: HttpStatus.NOT_FOUND, message: 'Record not found' };
      // P2003: foreign key points to a row that does not exist (or still in use).
      case 'P2003':
        return {
          status: HttpStatus.CONFLICT,
          message: 'A related record does not exist',
        };
      // Anything else is unexpected: do not leak Prisma internals to the client.
      default:
        return {
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'Internal server error',
        };
    }
  }
}
