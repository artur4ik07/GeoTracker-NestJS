import { IsISO8601, IsNumber, IsOptional, Max, Min } from 'class-validator';

export class CreateLocationDto {
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(-90)
  @Max(90)
  latitude!: number;

  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(-180)
  @Max(180)
  longitude!: number;

  @IsOptional()
  @IsISO8601({ strict: true })
  timestamp?: string;
}