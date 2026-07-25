import { Module } from '@nestjs/common'
import { PrismaModule } from './prisma/prisma.module'
import { ExamScoresModule } from './modules/exam-scores/exam-scores.module'

@Module({
  imports: [PrismaModule, ExamScoresModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
