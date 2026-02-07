import { Role } from '@prisma/client';
import { IsEmail, IsEnum, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsEmail({}, {message: 'Введите корректный email'})
  email: string;
  @IsString({message: 'Имя должно быть строкой'})
  fullName: string;
  @IsString({message: 'Пароль должен быть строкой'})
  @MinLength(6, {message: 'минимальная длина пароля 6 символов'})
  @MaxLength(12, {message: 'максимальная длина пароля 12 символов'})
  password: string;
  @IsEnum(Role, {message: 'Роль должна быть из следующих: USER или ADMIN'})
  role: Role;
}