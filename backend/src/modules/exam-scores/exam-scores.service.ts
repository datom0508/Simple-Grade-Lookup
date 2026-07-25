import { Injectable, NotFoundException } from '@nestjs/common'
import { ExamScoresRepository } from './exam-scores.repository'
import { ExamScore } from '@prisma/client'

@Injectable()
export class ExamScoresService {
  constructor(private readonly examScoresRepository: ExamScoresRepository) { }

  async getFirst10Scores(): Promise<ExamScore[]> {
    return this.examScoresRepository.findFirst10()
  }

  async getScoreById(id: string): Promise<ExamScore> {
    const score = await this.examScoresRepository.getById(id)
    if (!score) {
      throw new NotFoundException('Không tìm thấy thí sinh')
    }
    return score
  }

  async getScoreDistribution(subject: string): Promise<Object> {
    return this.examScoresRepository.getScoreDistribution(subject)
  }

  async getTop10GroupA(): Promise<ExamScore[]> {
    return this.examScoresRepository.getTop10GroupA()
  }
}
