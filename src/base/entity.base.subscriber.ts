import { InsertEvent, DataSource, EntitySubscriberInterface, EventSubscriber, UpdateEvent } from "typeorm";
import { RequestContextService } from "./request.context.service";
import { EntityBase } from "./base.entity";

@EventSubscriber()
export class EntityBaseSubscriber implements EntitySubscriberInterface {

    constructor(
        private readonly dataSource: DataSource,
        private readonly requestContextService: RequestContextService
    ) {
        this.dataSource.subscribers.push(this);
        //Register this class as a TypeORM event subscriber
        //So it can listen to database entity events.
    }

    beforeInsert(event: InsertEvent<any>): Promise<any> | void {
        const entity = event.entity;

        // check this entity is not an instance(Instance = object created from class) of EntityBase or its subclass
        if (!(entity instanceof EntityBase)) { return; }

        const userId = this.requestContextService.getUserId();
        if (!userId) return;

        entity.createdByUserId = userId;
        entity.updatedByUserId = userId;
    }

    beforeUpdate(event: UpdateEvent<any>): Promise<any> | void {
        const entity = event.entity;
        if (!(entity instanceof EntityBase)) { return; }

        // check this entity is not an instance(Instance = object created from class) of EntityBase or its subclass
        const userId = this.requestContextService.getUserId();
        if (!userId) return;

        entity.createdByUserId = userId;
        entity.updatedByUserId = userId;
    }
}