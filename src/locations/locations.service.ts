import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateLocationDto } from './dto/create-location.dto';
import { formatObjectId, toPoint } from './location.mapper';
import { LocationsRepository } from './locations.repository';

@Injectable()
export class LocationsService {
  constructor(private readonly repo: LocationsRepository) {}

  async getLatest(objectId: number) {
    const row = await this.repo.findLatest(objectId);
    if (!row) throw new NotFoundException(`Object ${formatObjectId(objectId)} not found`);
    return { objectId: formatObjectId(objectId), ...toPoint(row) };
  }

  async getTrack(objectId: number) {
    const rows = await this.repo.findTrack(objectId);
    if (rows.length === 0) throw new NotFoundException(`Object ${formatObjectId(objectId)} not found`);
    return { objectId: formatObjectId(objectId), points: rows.map(toPoint) };
  }

  async add(objectId: number, dto: CreateLocationDto) {
    const ms = dto.timestamp !== undefined ? Date.parse(dto.timestamp) : Date.now();
    const tsIso = new Date(Math.floor(ms / 1000) * 1000).toISOString();
    const row = await this.repo.insert(objectId, dto.latitude, dto.longitude, tsIso);
    if (!row) throw new ConflictException('A point with this objectId and timestamp already exists');
    return { objectId: formatObjectId(objectId), ...toPoint(row) };
  }
}