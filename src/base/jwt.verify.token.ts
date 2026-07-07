import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

export function JwtVerifyToken<T>(token: string | undefined, SECRET: string): T | undefined {
    const jwtService = new JwtService();
    try {
        if (token && SECRET) {
            const verified = jwtService.verify(token, { secret: SECRET }) as T;
            return verified;
        }
        return undefined;
    }
    catch (error) {
        throw new UnauthorizedException('Invalid token');
    }
}