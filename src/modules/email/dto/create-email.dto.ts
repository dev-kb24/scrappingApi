import { IsNotEmpty, IsString, IsIn, IsDateString, IsNumber } from 'class-validator';

export class CreateEmailDto {
  @IsString()
  @IsIn(['send', 'opened', 'responded'])
  @IsNotEmpty()
  status_email: 'send' | 'opened' | 'responded';

  @IsString()
  @IsIn(['site', 'marketing', 'devis'])
  @IsNotEmpty()
  type_email: 'site' | 'marketing' | 'devis';

  @IsDateString()
  @IsNotEmpty()
  date_envoi: string;

  @IsString()
  @IsNotEmpty()
  sujet: string;

  @IsNumber()
  @IsNotEmpty()
  id_etablissement: number;
}
