import { CreateClubDto } from './create-club.dto';
import { PartialType } from '@nestjs/swagger';

export class UpdateClubDTO extends PartialType(CreateClubDto) {}
