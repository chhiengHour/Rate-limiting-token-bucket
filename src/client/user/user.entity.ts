import { EntityBase } from 'src/base/base.entity';
import { Entity, Column } from 'typeorm';

@Entity()
export class User extends EntityBase {
  @Column({ type: 'varchar', length: 50, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  username: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  password: string;
}
