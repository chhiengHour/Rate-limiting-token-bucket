import { IsDefined, IsNotEmpty, IsString } from "class-validator";

export class CreateSystemUserDto {
    @IsDefined({ message: 'Name is required' })
    @IsNotEmpty({ message: 'Name is not allowed to be empty' })
    @IsString({ message: 'Name must be a string' })
    name: string;

    @IsDefined({ message: 'Username is required' })
    @IsNotEmpty({ message: 'Username is not allowed to be empty' })
    @IsString({ message: 'Username must be a string' })
    username: string;

    @IsDefined({ message: 'Password is required' })
    @IsNotEmpty({ message: 'Password is not allowed to be empty' })
    @IsString({ message: 'Password must be a string' })
    password: string;
}