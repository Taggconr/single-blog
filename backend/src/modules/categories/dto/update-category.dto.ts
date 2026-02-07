import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateCategoriesDto {
  @IsString()
  @IsOptional()
  @IsNotEmpty()
  title?: string;
  @IsString()
  @IsOptional()
  slug?: string;
}