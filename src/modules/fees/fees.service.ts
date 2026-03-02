// fees/fee.service.ts
import { Injectable, ForbiddenException, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Fee } from './entity/fees.entity';

@Injectable()
export class FeeService {
	constructor(
		@InjectRepository(Fee)
		private feeRepo: Repository<Fee>,
	) {}

	/* =====================
     CREATE FEE
     ===================== */

	async create(dto, user) {
		return this.feeRepo.save({
			...dto,
			school_id: user.schoolId,
			status: 'pending',
		});
	}

	/* =====================
     GET ALL FEES
     ===================== */

	async findAll(user) {
		if (user.schoolId === 0) return this.feeRepo.find();

		return this.feeRepo.find({
			where: { school_id: user.schoolId },
		});
	}

	/* =====================
     GET FEES OF STUDENT
     ===================== */

	async findByStudent(studentId: number, user) {
		if (user.schoolId === 0)
			return this.feeRepo.find({
				where: { student_id: studentId },
			});

		return this.feeRepo.find({
			where: {
				student_id: studentId,
				school_id: user.schoolId,
			},
		});
	}

	/* =====================
     UPDATE FEE
     ===================== */

	async update(id: number, dto, user) {
		const fee = await this.feeRepo.findOne({ where: { id } });

		if (!fee) throw new NotFoundException();

		if (user.schoolId !== 0 && fee.school_id !== user.schoolId) throw new ForbiddenException();

		if (fee.status === 'paid') throw new BadRequestException('Cannot edit paid fee');

		Object.assign(fee, dto);

		return this.feeRepo.save(fee);
	}

	/* =====================
     DELETE FEE
     ===================== */

	async delete(id: number, user) {
		const fee = await this.feeRepo.findOne({ where: { id } });

		if (!fee) throw new NotFoundException();

		if (user.schoolId !== 0 && fee.school_id !== user.schoolId) throw new ForbiddenException();

		if (fee.status === 'paid') throw new BadRequestException('Cannot delete paid fee');

		await this.feeRepo.delete(id);

		return { message: 'Fee deleted' };
	}

	/* =====================
     PAY FEE (Student/Admin)
     ===================== */

	async payFee(id: number, user) {
		const fee = await this.feeRepo.findOne({ where: { id } });

		if (!fee) throw new NotFoundException();

		if (user.schoolId !== 0 && fee.school_id !== user.schoolId) throw new ForbiddenException();

		if (fee.status === 'paid') throw new BadRequestException('Already paid');

		fee.status = 'paid';
		fee.payment_date = new Date();
		fee.paid_by = user.userId;
		fee.receipt_no = this.generateReceipt(fee.id);

		return this.feeRepo.save(fee);
	}

	/* =====================
     GENERATE RECEIPT
     ===================== */

	private generateReceipt(id: number): string {
		return `RCPT-${Date.now()}-${id}`;
	}
}
