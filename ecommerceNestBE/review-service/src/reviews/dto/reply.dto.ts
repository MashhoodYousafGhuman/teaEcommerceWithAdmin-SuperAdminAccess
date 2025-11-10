import { IsString, IsNotEmpty } from 'class-validator';

export class ReplyDto {
  @IsString()
  @IsNotEmpty()
  comment: string;
}
