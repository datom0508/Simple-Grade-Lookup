import { Controller, Get, Param, UseInterceptors, ClassSerializerInterceptor } from '@nestjs/common'
import { ExamScoresService } from './exam-scores.service'
import { ApiTags, ApiOperation } from '@nestjs/swagger'
import { ExamScoreEntity } from './entities/exam-score.entity'
import { GroupAScoreDto } from './dto/group-a-score.dto'

@ApiTags('exam-scores')
@Controller('exam-scores')
@UseInterceptors(ClassSerializerInterceptor)
export class ExamScoresController {
  constructor(private readonly examScoresService: ExamScoresService) { }

  @Get()
  @ApiOperation({ summary: 'Lấy thông tin 10 thí sinh đầu tiên' })
  async getFirst10Scores() {
    const result = await this.examScoresService.getFirst10Scores()
    return result.map(score => new ExamScoreEntity(score))
  }

  // lấy phổ điểm theo từng môn "subject"
  @Get('get-score-distribution/:subject')
  @ApiOperation({ summary: 'Lấy thông tin phổ điểm' })
  async getScoreDistribution(@Param('subject') subject: string) {
    const score_distribute = await this.examScoresService.getScoreDistribution(subject)
    return score_distribute
  }

  // lấy điểm của 1 thí sinh có "id"
  @Get('/get-score-by-id/:id')
  @ApiOperation({ summary: 'Lấy thông tin dựa trên id' })
  async getScoreById(@Param('id') id: string) {
    const score = await this.examScoresService.getScoreById(id)
    return new ExamScoreEntity(score)
  }

  // lấy top 10 thí sinh khối A
  @Get('/get-top-10-group-A')
  @ApiOperation({ summary: 'Lấy top 10 thí sinh khối A' })
  async getTop10GroupA() {
    const result = await this.examScoresService.getTop10GroupA()
    return result.map(score => new GroupAScoreDto(score))
  }
}

