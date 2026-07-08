import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { ToktenBucketService } from "./token.bucket.service";

@Injectable()
export class TokenBucketGuard implements CanActivate {
    constructor(private readonly toktenBucketService: ToktenBucketService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const allowed = await this.toktenBucketService.consume(`bucket_${request.ip}`);
        if (!allowed) {
            throw new HttpException({
                message: "To many requests"
            }, HttpStatus.TOO_MANY_REQUESTS)
        }

        return true;
    }
}
