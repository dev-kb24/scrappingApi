import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Etablissement } from 'src/infrastructure/sequelize/entities/Etablissement.model';
import { CreateEtablissementDto } from './dto/create-etablissement.dto';

@Injectable()
export class EtablissementService {
  constructor(
    @InjectModel(Etablissement)
    private readonly etablissementModel: typeof Etablissement,
  ) {}

  async create(createDto: CreateEtablissementDto) {
    const created = await this.etablissementModel.create({
      name: createDto.name,
      address: createDto.address,
      phone: createDto.phone,
      website: createDto.website,
      email: createDto.email,
      siret: createDto.siret,
      siren: createDto.siren,
    } as any);
    return created.get({ plain: true });
  }

  async findAll() {
    const rows = await this.etablissementModel.findAll();
    // map to plain objects
    return rows.map(r => r.get({ plain: true }));
  }

  async update(id: number, updateDto: Partial<CreateEtablissementDto>) {
    const item = await this.etablissementModel.findByPk(id);
    if (!item) throw new NotFoundException('Etablissement not found');
    await item.update(updateDto as any);
    return item.get({ plain: true });
  }

  async remove(id: number) {
    const item = await this.etablissementModel.findByPk(id);
    if (!item) throw new NotFoundException('Etablissement not found');
    await item.destroy();
    return { deleted: true };
  }
}
