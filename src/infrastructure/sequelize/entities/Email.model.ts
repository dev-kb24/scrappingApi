import { Table, Model, Column, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'emails',
  timestamps: false,
})
export class Email extends Model {
  @Column({
    type: DataType.ENUM('send', 'opened', 'responded'),
    allowNull: false,
    defaultValue: 'send',
  })
  status_email: 'send' | 'opened' | 'responded';

  @Column({ type: DataType.ENUM('site', 'marketing', 'devis'), allowNull: false })
  type_email: 'site' | 'marketing' | 'devis';

  @Column({ type: DataType.DATE, allowNull: false, defaultValue: DataType.NOW })
  date_envoi: Date;

  @Column({ type: DataType.STRING, allowNull: false })
  sujet: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  id_etablissement: number;
}
