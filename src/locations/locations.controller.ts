import { Body, Controller, Get, Param, Post, ValidationPipe } from '@nestjs/common';
import { CreateLocationDto } from './dto/create-location.dto';
import { LocationsService } from './locations.service';
import { ObjectIdPipe } from './object-id.pipe';

const bodyPipe = new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true });

@Controller('objects/:objectId')
export class LocationsController {
  constructor(private readonly service: LocationsService) {}

  @Get('location')
  latest(@Param('objectId', ObjectIdPipe) objectId: number) {
    return this.service.getLatest(objectId);
  }

  @Get('track')
  track(@Param('objectId', ObjectIdPipe) objectId: number) {
    return this.service.getTrack(objectId);
  }

  @Post('location')
  create(
    @Param('objectId', ObjectIdPipe) objectId: number,
    @Body(bodyPipe) dto: CreateLocationDto,
  ) {
    return this.service.add(objectId, dto);
  }
}