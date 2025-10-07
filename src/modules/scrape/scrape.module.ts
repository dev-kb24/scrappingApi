import { Module } from '@nestjs/common';
import { ScrapeService } from './scrape.service';
import { ScrapeController } from './scrape.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Scrape } from 'src/infrastructure/sequelize/entities/Scrape.model';

@Module({
  imports: [SequelizeModule.forFeature([Scrape])],
  controllers: [ScrapeController],
  providers: [ScrapeService],
})
export class ScrapeModule {}
