// fees/fee.controller.ts
import { Controller, Post, Get, Put, Delete, Param, Body, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { PermissionGuard } from 'src/common/guards/permissions.guard';
import { Permission } from 'src/common/decorators/permission.decorators';
import { FeeService } from './fees.service';

@ApiTags('Fees')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), PermissionGuard)
@Controller('fees')
export class FeeController {
	constructor(private readonly service: FeeService) {}

	@Permission('create_fee')
	@Post()
	create(@Body() dto, @Req() req) {
		return this.service.create(dto, req.user);
	}

	@Permission('view_fee')
	@Get()
	findAll(@Req() req) {
		return this.service.findAll(req.user);
	}

	@Permission('view_fee')
	@Get('student/:id')
	findByStudent(@Param('id') id: number, @Req() req) {
		return this.service.findByStudent(id, req.user);
	}

	@Permission('edit_fee')
	@Put(':id')
	update(@Param('id') id: number, @Body() dto, @Req() req) {
		return this.service.update(id, dto, req.user);
	}

	@Permission('delete_fee')
	@Delete(':id')
	delete(@Param('id') id: number, @Req() req) {
		return this.service.delete(id, req.user);
	}

	@Permission('pay_fee')
	@Post(':id/pay')
	pay(@Param('id') id: number, @Req() req) {
		return this.service.payFee(id, req.user);
	}
}
