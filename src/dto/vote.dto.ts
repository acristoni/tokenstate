import { ApiProperty } from '@nestjs/swagger';

export class VoteDto {
  @ApiProperty({ example: 1, description: 'Candidate index to vote' })
  index: number;
}