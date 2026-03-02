// subscriptions/subscription.controller.ts

import { Controller, Post, Put, Delete, Get, Param, Body, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { PermissionGuard } from 'src/common/guards/permissions.guard';
import { Permission } from 'src/common/decorators/permission.decorators';
import { SubscriptionService } from './suscription.service';
import { CreatePlanDto } from './dto/suscription.dto';

@ApiTags('Subscriptions')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), PermissionGuard)
@Controller('subscriptions')
export class SubscriptionController {
	constructor(private readonly service: SubscriptionService) {}

	/* =========================
     CREATE PLAN (SUPER ADMIN)
     ========================= */

	@Permission('create_plan')
	@Post('plan')
	createPlan(@Body() dto: CreatePlanDto) {
		return this.service.createPlan(dto);
	}

	/* =========================
     UPDATE PLAN
     ========================= */

	@Permission('edit_plan')
	@Put('plan/:id')
	updatePlan(@Param('id') id: number, @Body() dto) {
		return this.service.updatePlan(id, dto);
	}

	/* =========================
     DELETE PLAN
     ========================= */

	@Permission('delete_plan')
	@Delete('plan/:id')
	deletePlan(@Param('id') id: number) {
		return this.service.deletePlan(id);
	}

	/* =========================
     GET ALL PLANS
     ========================= */

	@Permission('view_subscription')
	@Get('plan')
	getAllPlans() {
		return this.service.getAllPlans();
	}

	/* =========================
     ASSIGN PLAN TO SCHOOL
     ========================= */

	@Permission('assign_plan')
	@Post('assign')
	assignPlan(@Body() dto) {
		return this.service.assignPlan(dto);
	}

	/* =========================
     GET SCHOOL SUBSCRIPTION
     ========================= */

	@Permission('view_subscription')
	@Get('school/:schoolId')
	getSchoolSubscription(@Param('schoolId') schoolId: number) {
		return this.service.getSchoolSubscription(schoolId);
	}

	/* =========================
     CANCEL SUBSCRIPTION
     ========================= */

	@Permission('cancel_subscription')
	@Post('cancel/:schoolId')
	cancelSubscription(@Param('schoolId') schoolId: number) {
		return this.service.cancelSubscription(schoolId);
	}

	/* =========================
     RENEW SUBSCRIPTION
     ========================= */

	@Permission('renew_subscription')
	@Post('renew/:schoolId')
	renewSubscription(@Param('schoolId') schoolId: number) {
		return this.service.renewSubscription(schoolId);
	}
}
