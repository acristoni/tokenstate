import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as Voting from '../blockchain/artifacts/contracts/Voting.sol/Voting.json';
import { ethers } from 'ethers';

@Injectable()
export class AppService {
  private contract;

  constructor(private configService: ConfigService) {
    const privateKey = this.configService.get<string>('PRIVATE_KEY') || '';
    const contractAddress = this.configService.get<string>('CONTRACT_ADDRESS') || '';
    const provider = new ethers.JsonRpcProvider(this.configService.get<string>('RPC_URL'));
    const wallet = new ethers.Wallet(privateKey, provider);
    this.contract = new ethers.Contract(
      contractAddress,
      Voting.abi,
      wallet
    );
  }

  async addCandidate(name: string) {
    const tx = await this.contract.addCandidate(name);
    return tx.wait();
  }

  async getCandidates() {
    const rawCandidates = await this.contract.getCandidates();

    const candidates = rawCandidates.map((candidate) => ({
      name: candidate.name,
      voteCount: candidate.voteCount.toString(),
    }));

    return candidates;
  }

  async vote(index: number) {
    const tx = await this.contract.vote(index);
    return tx.wait();
  }

  async getWinner() {
    return this.contract.getWinner();
  }
}
