import { SetMetadata } from '@nestjs/common';

export const PERMISSION_KEY = 'permission';
export const Permission = (permissionCode: string[] | string) => SetMetadata(PERMISSION_KEY, permissionCode);