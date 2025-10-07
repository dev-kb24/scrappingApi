import { Table, Model, Column, DataType } from "sequelize-typescript";

@Table({
  tableName: 'etablissements',
  timestamps: false,
})
export class Etablissement extends Model {
  @Column({ type: DataType.STRING })
  name: string;

  @Column({ type: DataType.STRING })
  address: string;

  @Column({ type: DataType.STRING })
  phone: string;

  @Column({ type: DataType.STRING })
  website: string;

  @Column({ type: DataType.STRING })
  email: string;

  @Column({ type: DataType.STRING })
  siret: string;

  @Column({ type: DataType.STRING })
  siren: string;
}
