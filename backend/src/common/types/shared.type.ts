import { Request } from 'express';

export enum AppRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export interface RequestWithUser extends Request {
  user: {
    userId: string;
    userEmail: string;
    role: AppRole;
  };
}

export interface JwtPayload {
  sub: string;
  email: string;
  role: AppRole;
  iat?: number;
  exp: number;
}

export type RefreshToken = string;