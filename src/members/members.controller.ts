import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNotFoundResponse,
  ApiConflictResponse,
  ApiParam,
} from '@nestjs/swagger';
import { MembersService } from './members.service';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { Member } from './entity/members.entity';

@ApiTags('Members')
@Controller('members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new member' })
  @ApiCreatedResponse({
    description: 'Member created successfully',
    type: Member,
  })
  @ApiConflictResponse({
    description: 'A member with that email already exists in the club',
  })
  create(@Body() createMemberDto: CreateMemberDto) {
    return this.membersService.create(createMemberDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all members' })
  @ApiOkResponse({ description: 'List of all members', type: [Member] })
  findAll() {
    return this.membersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a member by ID' })
  @ApiParam({ name: 'id', description: 'Member UUID' })
  @ApiOkResponse({ description: 'Member found', type: Member })
  @ApiNotFoundResponse({ description: 'Member not found' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.membersService.findOne(id);
  }

  @Get('club/club-members/:clubId')
  @ApiOperation({ summary: 'Get all active members of a club' })
  @ApiParam({ name: 'clubId', description: 'Club UUID' })
  @ApiOkResponse({ description: 'List of active club members', type: [Member] })
  findByClub(@Param('clubId') clubId: string) {
    return this.membersService.findByClub(clubId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a member' })
  @ApiParam({ name: 'id', description: 'Member UUID' })
  @ApiOkResponse({ description: 'Member updated successfully', type: Member })
  @ApiNotFoundResponse({ description: 'Member not found' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateMemberDto: UpdateMemberDto,
  ) {
    return this.membersService.update(id, updateMemberDto);
  }

  @Patch(':id/save-alumni')
  @ApiOperation({ summary: 'Mark a member as Alumni' })
  @ApiParam({ name: 'id', description: 'Member UUID' })
  @ApiOkResponse({ description: 'Member status set to Alumni', type: Member })
  @ApiNotFoundResponse({ description: 'Member not found' })
  saveAlumni(@Param('id', ParseUUIDPipe) id: string) {
    return this.membersService.saveAlumni(id);
  }

  @Patch(':id/set-member-inactive')
  @ApiOperation({ summary: 'Deactivate a member' })
  @ApiParam({ name: 'id', description: 'Member UUID' })
  @ApiOkResponse({ description: 'Member status set to Inactive' })
  @ApiNotFoundResponse({ description: 'Member not found' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.membersService.remove(id);
  }
}
