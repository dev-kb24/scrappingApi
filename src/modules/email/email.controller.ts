import { Controller, Post, Body, Get, Put, Param, Delete, HttpCode, UseInterceptors, ClassSerializerInterceptor } from '@nestjs/common';
import { EmailService } from './email.service';
import { CreateEmailDto } from './dto/create-email.dto';

@Controller('emails')
export class EmailController {
  constructor(private readonly service: EmailService) {}

  @Post()
  @UseInterceptors(ClassSerializerInterceptor)
  @HttpCode(201)
  create(@Body() dto: CreateEmailDto) {
    return this.service.create(dto);
  }

  @Get()
  @HttpCode(200)
  findAll() {
    return this.service.findAll();
  }

  @Put(':id')
  @HttpCode(200)
  update(@Param('id') id: string, @Body() dto: CreateEmailDto) {
    return this.service.update(Number(id), dto);
  }

  @Delete(':id')
  @HttpCode(200)
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}
