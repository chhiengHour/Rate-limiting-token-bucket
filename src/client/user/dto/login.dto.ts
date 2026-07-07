import { IsDefined, IsNotEmpty, IsString } from "class-validator";


export class LoginDto {

    @IsDefined({ message: "Username is required" })
    @IsNotEmpty({ message: "Username is not empty" })
    @IsString({ message: "Username must be a string" })
    username: string;

    @IsDefined({ message: "Password is required" })
    @IsNotEmpty({ message: "Password is not empty" })
    @IsString({ message: "password must be a string" })
    password: string;
}