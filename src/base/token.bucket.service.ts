import { Injectable } from "@nestjs/common";
import { RedisService } from "src/redis/redis.service";

@Injectable()
export class ToktenBucketService {
    constructor(
        private readonly redisService: RedisService
    ) { }

    async consume(key: string): Promise<boolean> {
        const redis = await this.redisService.getRedis();
        const data = await redis.hgetall(key);
        const capacity = 5; // Maximum number of tokens the bucket can hold
        const refillTime = 5; // Refill tokens every 5 seconds
        const dateNow = Date.now();

        let tokens = data.tokens && Number.isFinite(Number(data.tokens)) ? Number(data.tokens) : capacity;
        let timestamp = data.timestamp && Number.isFinite(Number(data.timestamp)) ? Number(data.timestamp) : dateNow;

        const seconds = (dateNow - timestamp) / 1000;
        const refill = Math.floor(seconds / refillTime);
        tokens = Math.min(capacity, (tokens + refill));

        if (tokens <= 0) {
            return false;
        }

        // Keep the remaining elapsed time for the next request.
        if (refill > 0) {
            timestamp += refill * refillTime * 1000;
        }

        tokens--;
        await redis.multi().hset(key, {
            tokens,
            timestamp
        }).expire(key, 60).exec();

        return true;
    }
}