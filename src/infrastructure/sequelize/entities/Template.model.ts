import { Table, Model, Column, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'templates',
  timestamps: false,
})
export class Template extends Model {
  @Column({ type: DataType.ENUM('email', 'prompt'), allowNull: false })
  type_template: 'email' | 'prompt';

  @Column({ type: DataType.TEXT, allowNull: false })
  content: string;
}
