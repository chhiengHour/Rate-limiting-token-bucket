import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { RequestContextService } from './request.context.service';

@Injectable()
export class RequestContextMiddleware implements NestMiddleware {
    constructor(private readonly requestContextService: RequestContextService) {}

    use(_req: Request, _res: Response, next: NextFunction): void {
        this.requestContextService.run(() => next());
    }
}
