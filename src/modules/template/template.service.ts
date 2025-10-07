import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Template } from 'src/infrastructure/sequelize/entities/Template.model';
import { CreateTemplateDto } from './dto/create-template.dto';

@Injectable()
export class TemplateService {
  constructor(
    @InjectModel(Template)
    private readonly templateModel: typeof Template,
  ) {}

  async create(dto: CreateTemplateDto) {
    const created = await this.templateModel.create({
      type_template: dto.type_template,
      content: dto.content,
    } as any);
    return created.get({ plain: true });
  }

  async findAll() {
    const rows = await this.templateModel.findAll();
    return rows.map(r => r.get({ plain: true }));
  }

  async update(id: number, dto: Partial<CreateTemplateDto>) {
    const item = await this.templateModel.findByPk(id);
    if (!item) throw new NotFoundException('Template not found');
    await item.update(dto as any);
    return item.get({ plain: true });
  }

  async remove(id: number) {
    const item = await this.templateModel.findByPk(id);
    if (!item) throw new NotFoundException('Template not found');
    await item.destroy();
    return { deleted: true };
  }
}
