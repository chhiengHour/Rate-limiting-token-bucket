import { Injectable } from '@nestjs/common';
import { AsyncLocalStorage } from 'node:async_hooks';

type RequestStore = {
    userId?: number;
};

@Injectable()
export class RequestContextService {
    private readonly storage = new AsyncLocalStorage<RequestStore>();
    run<T>(callback: () => T): T {
        return this.storage.run({}, callback);
    }

    setUserId(userId: number): void {
        const store = this.storage.getStore();
        if (store) {
            store.userId = userId;
        }
    }

    getUserId(): number | undefined {
        return this.storage.getStore()?.userId;
    }
}
