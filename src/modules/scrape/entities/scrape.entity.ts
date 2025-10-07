import { ProgressEnum } from "src/infrastructure/sequelize/entities/Scrape.model";

export class Scrape {
    private id: number;
    private name: string;
    private keyword: string;
    private city: string;
    private progress: ProgressEnum
}
