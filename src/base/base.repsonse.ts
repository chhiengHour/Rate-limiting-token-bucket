import { HttpStatus } from "@nestjs/common";

export class BaseResponse<T> {
    status: number = HttpStatus.OK;
    message: string = "success";
    data?: T;

    constructor(data?: T) {
        this.data = data;
    }
}