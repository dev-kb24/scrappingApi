import { Controller, Get, Post, Body, Put, Param, Delete, HttpCode, UseInterceptors, ClassSerializerInterceptor } from '@nestjs/common';
import { EtablissementService } from './etablissement.service';
import { CreateEtablissementDto } from './dto/create-etablissement.dto';

@Controller('etablissements')
export class EtablissementController {
  constructor(private readonly service: EtablissementService) {}

  @Post()
  @UseInterceptors(ClassSerializerInterceptor)
  @HttpCode(201)
  create(@Body() dto: CreateEtablissementDto) {
    return this.service.create(dto);
  }

  @Get()
  @HttpCode(200)
  findAll() {
    return this.service.findAll();
  }

  @Put(':id')
  @HttpCode(200)
  @UseInterceptors(ClassSerializerInterceptor)
  update(@Param('id') id: string, @Body() dto: CreateEtablissementDto) {
    return this.service.update(Number(id), dto);
  }

  @Delete(':id')
  @HttpCode(200)
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}
