import { Controller, Post, Body, Get, Put, Param, Delete, HttpCode, UseInterceptors, ClassSerializerInterceptor } from '@nestjs/common';
import { TemplateService } from './template.service';
import { CreateTemplateDto } from './dto/create-template.dto';

@Controller('templates')
export class TemplateController {
  constructor(private readonly service: TemplateService) {}

  @Post()
  @UseInterceptors(ClassSerializerInterceptor)
  @HttpCode(201)
  create(@Body() dto: CreateTemplateDto) {
    return this.service.create(dto);
  }

  @Get()
  @HttpCode(200)
  findAll() {
    return this.service.findAll();
  }

  @Put(':id')
  @HttpCode(200)
  update(@Param('id') id: string, @Body() dto: CreateTemplateDto) {
    return this.service.update(Number(id), dto);
  }

  @Delete(':id')
  @HttpCode(200)
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}
