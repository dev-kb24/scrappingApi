import { Test, TestingModule } from '@nestjs/testing';
import { ScrapeController } from '../src/scrape/scrape.controller';
import { ScrapeService } from '../src/scrape/scrape.service';

describe('ScrapeController', () => {
  let controller: ScrapeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ScrapeController],
      providers: [ScrapeService],
    }).compile();

    controller = module.get<ScrapeController>(ScrapeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
