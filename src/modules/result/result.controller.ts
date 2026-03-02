import { Controller, Post, Get, Param, Body, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { PermissionGuard } from 'src/common/guards/permissions.guard';
import { Permission } from 'src/common/decorators/permission.decorators';
import { ResultService } from './result.service';

@ApiTags('Results')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), PermissionGuard)
@Controller('results')
export class ResultController {
	constructor(private readonly service: ResultService) {}

	@Permission('enter_marks')
	@Post()
	enterMarks(@Body() dto, @Req() req) {
		return this.service.enterMarks(dto, req.user);
	}

	@Permission('publish_result')
	@Post(':id/publish')
	publish(@Param('id') id: number, @Req() req) {
		return this.service.publishResult(id, req.user);
	}

	@Permission('view_result')
	@Get(':studentId/:examId')
	view(@Param() param, @Req() req) {
		return this.service.viewResult(param.studentId, param.examId, req.user);
	}
}
