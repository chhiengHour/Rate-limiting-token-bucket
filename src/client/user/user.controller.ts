import { Body, Controller, Get, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { LoginDto } from './dto/login.dto';
import { BaseResponse } from '../../base/base.repsonse';
import { TokenDto } from './dto/token.dto';
import { Authurization } from '../../base/authurization';
import { Permission } from 'src/base/permission';
import { CreateSystemUserDto } from './dto/create.system.user.tdo';
import { TokenBucketGuard } from 'src/base/token.bucket.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post('login')
  @UseGuards(TokenBucketGuard)
  @HttpCode(HttpStatus.OK)
  async login(@Body() request: LoginDto): Promise<BaseResponse<TokenDto>> {
    return await this.userService.login(request);
  }

  @Get('profile')
  @HttpCode(HttpStatus.OK)
  @UseGuards(Authurization)
  // @Permission('system:user:profile:view')
  async profile(): Promise<BaseResponse<number>> {
    const result = new BaseResponse<number>(1);
    return result;
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  @UseGuards(Authurization)
  @Permission('system:user:createewee')
  async create(@Body() request: CreateSystemUserDto): Promise<BaseResponse<number>> {
    return this.userService.create(request);
  }
}
