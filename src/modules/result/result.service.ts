// results/result.service.ts
import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Result } from './entity/result.entity';
import { ResultMarks } from './entity/result-marks.entity';
import { Subject } from './entity/subject.entity';

@Injectable()
export class ResultService {
	constructor(
		@InjectRepository(Result)
		private resultRepo: Repository<Result>,

		@InjectRepository(ResultMarks)
		private resultMarksRepo: Repository<ResultMarks>,

		@InjectRepository(Subject)
		private subjectRepo: Repository<Subject>,
	) {}

	/* =====================
     ENTER MARKS
     ===================== */

	async enterMarks(dto, user) {
		const result = await this.resultRepo.save({
			school_id: user.schoolId,
			student_id: dto.student_id,
			exam_id: dto.exam_id,
		});

		let total = 0;
		let maxTotal = 0;

		for (const item of dto.marks) {
			const subject = await this.subjectRepo.findOne({
				where: { id: item.subject_id },
			});

			if (!subject) throw new NotFoundException();

			if (item.marks_obtained > subject.max_marks) throw new ForbiddenException('Marks exceed max limit');

			total += item.marks_obtained;
			maxTotal += subject.max_marks;

			await this.resultMarksRepo.save({
				result_id: result.id,
				subject_id: item.subject_id,
				marks_obtained: item.marks_obtained,
			});
		}

		result.total_marks = total;
		result.percentage = (total / maxTotal) * 100;

		return this.resultRepo.save(result);
	}

	/* =====================
     PUBLISH RESULT
     ===================== */

	async publishResult(resultId: number, user) {
		const result = await this.resultRepo.findOne({
			where: { id: resultId },
		});

		if (!result) throw new NotFoundException();

		result.is_published = true;

		return this.resultRepo.save(result);
	}

	/* =====================
     VIEW RESULT
     ===================== */

	async viewResult(studentId: number, examId: number, user) {
		const result = await this.resultRepo.findOne({
			where: {
				student_id: studentId,
				exam_id: examId,
			},
		});

		if (!result) throw new NotFoundException();

		if (!result.is_published && user.schoolId !== 0) throw new ForbiddenException('Result not published');

		const marks = await this.resultMarksRepo.find({
			where: { result_id: result.id },
		});

		return {
			result,
			marks,
		};
	}
}
