import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Template } from 'src/infrastructure/sequelize/entities/Template.model';
import { TemplateService } from './template.service';
import { TemplateController } from './template.controller';

@Module({
  imports: [SequelizeModule.forFeature([Template])],
  controllers: [TemplateController],
  providers: [TemplateService],
})
export class TemplateModule {}
