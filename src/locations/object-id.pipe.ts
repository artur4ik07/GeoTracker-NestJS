import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

const OBJECT_ID_RE = /^object-(\d{1,9})$/;

@Injectable()
export class ObjectIdPipe implements PipeTransform<string, number> {
  transform(value: string): number {
    const match = OBJECT_ID_RE.exec(value);
    if (!match) {
      throw new BadRequestException('objectId must match object-<1..9 digits>');
    }
    return Number(match[1]);
  }
}