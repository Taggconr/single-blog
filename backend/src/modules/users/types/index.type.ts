import { Role } from '@prisma/client';

export class UserResponseType {
  id: string;
  fullName: string;
  email: string;
  role: Role;
  createdAt: Date;
}