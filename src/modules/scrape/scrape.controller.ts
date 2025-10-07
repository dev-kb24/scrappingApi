import { Controller, Get, Post, Body, Put, Param, Delete, UseInterceptors, ClassSerializerInterceptor, HttpCode } from '@nestjs/common';
import { ScrapeService } from './scrape.service';
import { CreateScrapeDto } from './dto/create-scrape.dto';

@Controller('scrape')
export class ScrapeController {
  constructor(private readonly scrapeService: ScrapeService) {}

  @Post()
  @UseInterceptors(ClassSerializerInterceptor)
  @HttpCode(201)
  create(@Body() createScrapeDto: CreateScrapeDto) {
    return this.scrapeService.create(createScrapeDto);
  }

  @Get('/')
   @HttpCode(200)
  findAll() {
    return this.scrapeService.findAll();
  }

  @Put(':id')
  @HttpCode(200)
  update(@Param('id') id: string, @Body() dto: CreateScrapeDto) {
    return this.scrapeService.update(Number(id), dto);
  }

  @Delete(':id')
  @HttpCode(200)
  remove(@Param('id') id: string) {
    return this.scrapeService.remove(Number(id));
  }
}
