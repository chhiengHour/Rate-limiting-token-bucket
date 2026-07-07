import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { JwtVerifyToken } from "./jwt.verify.token";
import { TokenPayloadDto } from "./token.payload.dto";
import { Reflector } from "@nestjs/core";
import { RequestContextService } from "./request.context.service";
import { RedisService } from "src/redis/redis.service";
import { UserType } from "./dto/user.type.enum";

@Injectable()
export class Authurization implements CanActivate {
    constructor(
        private readonly reflector: Reflector,
        private readonly requestContextService: RequestContextService,
        private readonly redisService: RedisService
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        let token = request.headers['authorization'];
        if (!token) { return false; }
        token = token.split(' ')[1];

        const payload = JwtVerifyToken<TokenPayloadDto>(token, process.env.JWT_SECRET);
        if (!payload?.userId) return false;

        this.requestContextService.setUserId(payload.userId)
        if (Number(payload.type) === UserType.CLIENT) return true;

        const permissionMetaData = this.reflector.get<string[]>(
            'permission',
            context.getHandler()
        );

        const permissionMetaDataArray = Array.isArray(permissionMetaData) ? permissionMetaData : permissionMetaData === undefined || permissionMetaData === null || permissionMetaData === "" ? [] : [permissionMetaData];
        if (!permissionMetaDataArray.length) return true;

        const userPermissionRedisKey = `system_user_permissions_${payload.userId}`
        const data = await this.redisService.get(userPermissionRedisKey);

        return (data ?? []).some(p =>
            permissionMetaDataArray.includes(p),
        );
    }
}
