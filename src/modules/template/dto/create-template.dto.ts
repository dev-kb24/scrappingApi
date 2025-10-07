import { IsNotEmpty, IsString, IsIn } from 'class-validator';

export class CreateTemplateDto {
  @IsString()
  @IsIn(['email', 'prompt'])
  @IsNotEmpty()
  type_template: 'email' | 'prompt';

  @IsString()
  @IsNotEmpty()
  content: string;
}
