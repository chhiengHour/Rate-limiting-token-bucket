import { Injectable, OnModuleInit } from '@nestjs/common';
import { User } from '../user/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserSeedService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly systemUserRepository: Repository<User>,
  ) { }

  async onModuleInit() {
    await this.seedDefaultUser();
  }

  async seedDefaultUser() {
    const exist = await this.systemUserRepository.findOne({
      where: { username: 'default' },
    });

    if (exist) {
      console.log('Default user already exists');
      return;
    }

    const hash = await bcrypt.hash('123456', 10);

    const admin = this.systemUserRepository.create({
      name: 'Default',
      username: 'default',
      password: hash,
      createdByUserId: null,
      updatedByUserId: null,
    });

    await this.systemUserRepository.save(admin);

    console.log('User seeded successfully');
  }
}
