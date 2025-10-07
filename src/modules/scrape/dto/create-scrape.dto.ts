import { IsNotEmpty, IsString } from "class-validator";

export class CreateScrapeDto {
   
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    keyword: string;

    @IsString()
    @IsNotEmpty()
    city: string
}
