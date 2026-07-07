import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
    private readonly logger = new Logger('HTTP');

    use(req: Request, res: Response, next: NextFunction) {
        const { method, originalUrl } = req;
        const start = Date.now();

        // this.logger.log(`Incoming Request: ${method} ${originalUrl}`);

        this.logger.log(`\x1b[36mIncoming Request:\x1b[0m ${method} ${originalUrl}`);

        res.on('finish', () => {
            const duration = Date.now() - start;

            // this.logger.log(
            //     `Response: ${method} ${originalUrl} - ${res.statusCode} +${duration}ms`,
            // );

            this.logger.log(
                `\x1b[36mResponse:\x1b[0m ${method} ${originalUrl} - ` +
                `\x1b[33m${res.statusCode}\x1b[0m +` +
                `\x1b[32m${duration}ms\x1b[0m`,
            );
        });

        next();
    }
}