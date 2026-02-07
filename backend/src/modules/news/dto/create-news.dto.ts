import { IsOptional, IsString, isString, IsUUID, MaxLength, MinLength } from 'class-validator';

export class CreateNewsDto {
  @IsString()
  @MinLength(4, {message: 'Минимальное количесвто символов 4!'})
  @MaxLength(200, {message: 'Максимальное кол-во символов 200!'})
  title: string;
  @IsString()
  @MinLength(20, {message: 'Минимальное кол-во симвлов 20!'})
  content: string;
  @IsOptional()
  isActive?: boolean;
  @IsUUID(4, {message: 'Неправильный формат id'})
  categoryId: string;
}