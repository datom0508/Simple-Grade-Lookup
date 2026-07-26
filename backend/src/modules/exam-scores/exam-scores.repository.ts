import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'
import { ExamScore } from '@prisma/client'
import { time } from 'console'

@Injectable()
export class ExamScoresRepository {
  constructor(private readonly prisma: PrismaService) { }

  async findFirst10(): Promise<ExamScore[]> {
    return this.prisma.examScore.findMany({
      take: 10,
    })
  }

  async getScoreDistribution(subject: string): Promise<Object> {
    const [tu8TroLen, tu6DenDuoi8, tu4DenDuoi6, duoi4] = await this.prisma.$transaction([
      // từ 8 trở lên
      this.prisma.examScore.count({
        where: { [subject]: { gte: 8 } }
      }),

      // <8 và >=6
      this.prisma.examScore.count({
        where: { [subject]: { lt: 8, gte: 6 } }
      }),

      // <6 và >=4
      this.prisma.examScore.count({
        where: { [subject]: { lt: 6, gte: 4 } }
      }),

      // <4
      this.prisma.examScore.count({
        where: { [subject]: { lt: 4 } }
      })
    ], {
      timeout: 20000
    })

    return {
      'level1': tu8TroLen,
      'level2': tu6DenDuoi8,
      'level3': tu4DenDuoi6,
      'level4': duoi4
    }

  }

  async getById(id: string): Promise<ExamScore | null> {
    return this.prisma.examScore.findFirst({
      where: {
        sbd: id
      }
    })
  }

  async getTop10GroupA(): Promise<ExamScore[]> {
    return this.prisma.$queryRaw`
      SELECT *
      FROM "ExamScore"
      WHERE toan IS NOT NULL AND vat_li IS NOT NULL AND hoa_hoc IS NOT NULL
      ORDER BY (toan + vat_li + hoa_hoc) DESC
      LIMIT 10
    `
  }
}
