import { Module } from '@nestjs/common';
import { ExamScoresController } from './exam-scores.controller';
import { ExamScoresService } from './exam-scores.service';
import { ExamScoresRepository } from './exam-scores.repository';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ExamScoresController],
  providers: [ExamScoresService, ExamScoresRepository],
})
export class ExamScoresModule { }
