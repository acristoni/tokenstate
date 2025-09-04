import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiBody } from '@nestjs/swagger';
import { VoteDto } from './dto/vote.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('candidates')
  @ApiBody({
    description: 'Adiciona um novo candidato',
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string', example: 'Adonai Cristoni' },
      },
    },
  })
  async addCandidate(@Body('name') name: string) {
    return await this.appService.addCandidate(name);
  }

  @Get('candidates')
  async getCandidates() {
    return await this.appService.getCandidates();
  }

  @Post('vote')
  @ApiBody({ type: VoteDto })
  async vote(@Body() voteDto: VoteDto) {
    return this.appService.vote(voteDto.index);
  }

  @Get('winner')
  async getWinner() {
    return this.appService.getWinner();
  }
}
