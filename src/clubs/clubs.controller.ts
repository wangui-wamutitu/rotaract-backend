import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiConflictResponse,
  ApiParam,
} from '@nestjs/swagger';
import { ClubsService } from './clubs.service';
import { CreateClubDto } from './dto/create-club.dto';
import { UpdateClubDTO } from './dto/update-club.dto';
import { Club } from './entity/clubs.entity';

@ApiTags('Clubs')
@Controller('clubs')
export class ClubsController {
  constructor(private readonly clubsService: ClubsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new club' })
  @ApiCreatedResponse({ description: 'Club created successfully', type: Club })
  @ApiConflictResponse({ description: 'A club with that name already exists' })
  create(@Body() createClubDto: CreateClubDto) {
    return this.clubsService.create(createClubDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all active clubs' })
  @ApiOkResponse({ description: 'List of active clubs', type: [Club] })
  findAll() {
    return this.clubsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a club by ID' })
  @ApiParam({ name: 'id', description: 'Club UUID' })
  @ApiOkResponse({ description: 'Club found', type: Club })
  @ApiNotFoundResponse({ description: 'Club not found' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.clubsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a club' })
  @ApiParam({ name: 'id', description: 'Club UUID' })
  @ApiOkResponse({ description: 'Club updated successfully', type: Club })
  @ApiNotFoundResponse({ description: 'Club not found' })
  @ApiConflictResponse({ description: 'A club with that name already exists' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateClubDto: UpdateClubDTO,
  ) {
    return this.clubsService.update(id, updateClubDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Deactivate a club (soft delete)' })
  @ApiParam({ name: 'id', description: 'Club UUID' })
  @ApiNoContentResponse({ description: 'Club deactivated successfully' })
  @ApiNotFoundResponse({ description: 'Club not found' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.clubsService.remove(id);
  }
}
