import { Module } from '@nestjs/common';
import { DatabaseModule } from './infrastructure/sequelize/database.module';
import { ScrapeModule } from './modules/scrape/scrape.module';
import { EtablissementModule } from './modules/etablissements/etablissement.module';
import { EmailModule } from './modules/email/email.module';
import { TemplateModule } from './modules/template/template.module';

@Module({
  imports: [DatabaseModule, ScrapeModule, EtablissementModule, EmailModule, TemplateModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
