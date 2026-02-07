import { IsEmail, IsEnum, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { Role } from '@prisma/client';

export class UpdateUserDto {
  @IsOptional()
  @IsEmail({}, {message: 'Введите корректный email'})
  email?: string;
  @IsOptional()
  @IsString({message: 'Имя должно быть строкой'})
  fullName?: string;
  @IsOptional()
  @IsString({message: 'Пароль должен быть строкой'})
  @MinLength(6, {message: 'минимальная длина пароля 6 символов'})
  @MaxLength(12, {message: 'максимальная длина пароля 12 символов'})
  password?: string;
  @IsOptional()
  @IsEnum(Role, {message: 'Роль должна быть из следующих: USER или ADMIN'})
  role?: Role;
}