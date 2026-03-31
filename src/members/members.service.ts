import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Member } from './entity/members.entity';
import { Repository } from 'typeorm';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';

@Injectable()
export class MembersService {
  constructor(
    @InjectRepository(Member)
    private readonly membersRepository: Repository<Member>,
  ) {}

  async create(createMemberDto: CreateMemberDto): Promise<Member> {
    const member = await this.membersRepository.findOne({
      where: { email: createMemberDto.email, clubId: createMemberDto.clubId },
    });

    if (member) {
      throw new ConflictException(
        `Member with email "${createMemberDto.email}" already exists`,
      );
    } else {
      const newMember = this.membersRepository.create(createMemberDto);
      return this.membersRepository.save(newMember);
    }
  }

  async findAll(): Promise<Member[]> {
    return this.membersRepository.find();
  }

  async findOne(id: string): Promise<Member> {
    const member = await this.membersRepository.findOne({ where: { id } });

    if (!member) {
      throw new NotFoundException(`Member with ID "${id}" not found`);
    }

    return member;
  }

  async findByClub(clubId: string): Promise<Member[]> {
    return this.membersRepository.find({ where: { clubId, status: 'Active' } });
  }

  async update(id: string, updateMemberDto: UpdateMemberDto): Promise<Member> {
    const member = await this.findOne(id);
    Object.assign(member, updateMemberDto);
    return this.membersRepository.save(member);
  }

  async remove(id: string): Promise<void> {
    const member = await this.findOne(id);
    member.status = 'Inactive';
    await this.membersRepository.save(member);
  }

  async saveAlumni(id: string): Promise<Member> {
    const member = await this.findOne(id);
    member.status = 'Alumni';
    return this.membersRepository.save(member);
  }
}
