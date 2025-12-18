import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateVehiculeDto {
  @IsString()
  @IsNotEmpty()
  Brand?: string;

  @IsString()
  @IsNotEmpty()
  Model?: number;

  @IsString()
  @IsNotEmpty()
  Year?: number;
  @IsString()
  @IsNotEmpty()
  PricePerDay?: number;
  @IsString()
  @IsNotEmpty()
  Available: boolean;
}
