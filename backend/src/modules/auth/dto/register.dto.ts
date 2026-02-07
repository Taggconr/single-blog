import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, {message: 'Задан неккоректный email адрес!'})
  email: string;
  @IsString({message: 'Пароль должен быть строкой'})
  @MinLength(6, {message: 'Минимальное кол-во символов должно быть равно 6'})
  @MaxLength(12, {message: 'Минимальное кол-во символов должно быть равно 12'})
  password: string;
  @IsString({message: 'Имя пользователья должно быть строкой'})
  fullName: string;
}