import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateScrapeDto } from './dto/create-scrape.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Scrape } from 'src/infrastructure/sequelize/entities/Scrape.model';

@Injectable()
export class ScrapeService {
  constructor(
    @InjectModel(Scrape)
    private readonly scrapeModel: typeof Scrape,
  ) {}

  async create(createScrapeDto: CreateScrapeDto): Promise<Scrape> {
    const created = await this.scrapeModel.create({
      name: createScrapeDto.name,
      keyword: createScrapeDto.keyword,
      city: createScrapeDto.city,
    } as any);
    return created.get({plain: true});
  }

  async findAll(): Promise<any[]> {
    const rows = await this.scrapeModel.findAll();
    return rows.map(r => r.get({ plain: true }));
  }

  async update(id: number, updateDto: Partial<CreateScrapeDto>) {
    const item = await this.scrapeModel.findByPk(id);
    if (!item) throw new NotFoundException('Scrape not found');
    await item.update(updateDto as any);
    return item.get({ plain: true });
  }

  async remove(id: number) {
    const item = await this.scrapeModel.findByPk(id);
    if (!item) throw new NotFoundException('Scrape not found');
    await item.destroy();
    return { deleted: true };
  }
}
