import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { LoginDto } from './dto/login.dto';
import { BaseResponse } from '../../base/base.repsonse';
import * as bcrypt from 'bcrypt';
import { TokenDto } from './dto/token.dto';
import { TokenPayloadDto } from '../../base/token.payload.dto';
import { JwtService } from '@nestjs/jwt';
import { CreateSystemUserDto } from './dto/create.system.user.tdo';
import { RedisService } from 'src/redis/redis.service';
import { UserType } from 'src/base/dto/user.type.enum';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly redisService: RedisService,
  ) { }

  async login(request: LoginDto): Promise<BaseResponse<TokenDto>> {

    const user = await this.userRepository.findOne({
      where: { username: request.username },
      select: {
        id: true,
        name: true,
        username: true,
        password: true
      }
    });

    if (!user) {
      throw new NotFoundException('user not found');
    }

    const isPasswordValid = await bcrypt.compare(request.password, user.password);
    if (!isPasswordValid) {
      throw new BadRequestException('Invalid password');
    }

    const payload: TokenPayloadDto = {
      userId: user.id,
      name: user.name,
      username: user.username,
      type: UserType.CLIENT
    }

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        expiresIn: '1300s'
      }),
      this.jwtService.signAsync(payload, {
        expiresIn: '7d'
      })
    ]);

    const result = new BaseResponse<TokenDto>();
    result.data = {
      accessToken: accessToken,
      refreshToken: refreshToken
    }

    return result;
  }

  async create(rerquest: CreateSystemUserDto): Promise<BaseResponse<number>> {
    const userExist = await this.userRepository.findOne({
      where: {
        username: rerquest.username
      }
    });

    if (userExist) {
      throw new BadRequestException("Username already existing in database");
    }

    const passwordHash = await bcrypt.hash(rerquest.password, 10);
    const user = await this.userRepository.save(
      this.userRepository.create({
        username: rerquest.username,
        name: rerquest.name,
        password: passwordHash,
      })
    );

    return new BaseResponse<number>(user.id);
  }
}
