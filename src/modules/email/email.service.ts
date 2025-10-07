import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Email } from 'src/infrastructure/sequelize/entities/Email.model';
import { CreateEmailDto } from './dto/create-email.dto';

@Injectable()
export class EmailService {
  constructor(
    @InjectModel(Email)
    private readonly emailModel: typeof Email,
  ) {}

  async create(dto: CreateEmailDto) {
    const created = await this.emailModel.create({
      status_email: dto.status_email,
      type_email: dto.type_email,
      date_envoi: dto.date_envoi,
      sujet: dto.sujet,
      id_etablissement: dto.id_etablissement,
    } as any);
    return created.get({ plain: true });
  }

  async findAll() {
    const rows = await this.emailModel.findAll();
    return rows.map(r => r.get({ plain: true }));
  }

  async update(id: number, dto: Partial<CreateEmailDto>) {
    const item = await this.emailModel.findByPk(id);
    if (!item) throw new NotFoundException('Email not found');
    await item.update(dto as any);
    return item.get({ plain: true });
  }

  async remove(id: number) {
    const item = await this.emailModel.findByPk(id);
    if (!item) throw new NotFoundException('Email not found');
    await item.destroy();
    return { deleted: true };
  }
}
