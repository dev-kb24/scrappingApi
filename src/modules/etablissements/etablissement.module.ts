import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Etablissement } from 'src/infrastructure/sequelize/entities/Etablissement.model';
import { EtablissementService } from './etablissement.service';
import { EtablissementController } from './etablissement.controller';

@Module({
  imports: [SequelizeModule.forFeature([Etablissement])],
  controllers: [EtablissementController],
  providers: [EtablissementService],
})
export class EtablissementModule {}
