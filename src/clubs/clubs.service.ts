import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateClubDto } from './dto/create-club.dto';
import { Club } from './entity/clubs.entity';
import { UpdateClubDTO } from './dto/update-club.dto';

@Injectable()
export class ClubsService {
  constructor(
    @InjectRepository(Club)
    private readonly clubsRepository: Repository<Club>,
  ) {}

  async create(createClubDto: CreateClubDto): Promise<Club> {
    const existing = await this.clubsRepository.findOne({
      where: { name: createClubDto.name },
    });

    if (existing) {
      throw new ConflictException(
        `Club "${createClubDto.name}" already exists`,
      );
    }

    const club = this.clubsRepository.create(createClubDto);
    return this.clubsRepository.save(club);
  }

  async findAll(): Promise<Club[]> {
    return this.clubsRepository.find({ where: { isActive: true } });
  }

  async findOne(id: string): Promise<Club> {
    const club = await this.clubsRepository.findOne({ where: { id } });

    if (!club) {
      throw new NotFoundException(`Club with ID "${id}" not found`);
    }

    return club;
  }

  async update(id: string, updateClubDto: UpdateClubDTO): Promise<Club> {
    const club = await this.findOne(id);

    if (updateClubDto.name && updateClubDto.name !== club.name) {
      const existing = await this.clubsRepository.findOne({
        where: { name: updateClubDto.name },
      });

      if (existing) {
        throw new ConflictException(
          `Club "${updateClubDto.name}" already exists`,
        );
      }
    }

    Object.assign(club, updateClubDto);
    return this.clubsRepository.save(club);
  }

  async remove(id: string): Promise<void> {
    const club = await this.findOne(id);
    club.isActive = false;
    await this.clubsRepository.save(club);
  }
}
