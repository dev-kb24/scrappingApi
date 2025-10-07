import { Table, Model, Column, DataType } from "sequelize-typescript";

export enum ProgressEnum {
  PROGRESS = 'in progress',
  FAILED = 'failed',
  SUCCESS = 'success',
}

@Table({
    tableName: "scrape",
    timestamps: false
})
export class Scrape extends Model {
    @Column({
         type: DataType.STRING
    })
    name: string;

    @Column({ type: DataType.STRING })
    keyword: string;

    @Column({ type: DataType.STRING })
    city: string;
    
    @Column({
        type: DataType.ENUM(...Object.values(ProgressEnum)),
        allowNull: false,
        defaultValue: ProgressEnum.PROGRESS
    })
    progress: ProgressEnum
    
}