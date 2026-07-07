import { UserType } from "./dto/user.type.enum";

export class TokenPayloadDto {
    userId: number;
    name: string;
    username: string;
    type: UserType;
}