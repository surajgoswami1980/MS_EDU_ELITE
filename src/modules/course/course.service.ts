import { Injectable, Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository, MoreThan } from 'typeorm';
import Redis from 'ioredis';
import { REDIS_CLIENT } from 'src/common/providers/redis.provider';
import { CourseMaster } from './entities/course.entity';
import { Reviews } from '../home/entities/review.entity';
import { RelatedCourses } from './entities/related_courses.entity';
import { Coursefaqs } from './entities/course_faqs.entity';
import { CourseComboRelations } from './entities/course_combo_relations.entity';
import { CourseComOffRelations } from './entities/course_comp_off_relations.entity';
import { Transactions } from './entities/transactions.entity';
import { BackendUsers } from '../home/entities/backend_users.entity';
import { AppHomeLayouts } from '../home/entities/app_home_layouts.entity';
import { attachPagination, paginateFind } from 'src/common/helpers/pagination.helper';

@Injectable()
export class CourseService {
	private readonly otpTTL: number;
	private readonly redisOtpKey: string;

	constructor(
		private readonly jwtService: JwtService,
		private readonly config: ConfigService,
		@InjectRepository(CourseMaster)
		private readonly courseMasterModel: Repository<CourseMaster>,
		@InjectRepository(Reviews)
		private readonly reviewsModel: Repository<Reviews>,
		@InjectRepository(RelatedCourses)
		private readonly relatedCoursesModel: Repository<RelatedCourses>,
		@InjectRepository(Coursefaqs)
		private readonly coursefaqsModel: Repository<Coursefaqs>,
		@InjectRepository(CourseComboRelations)
		private readonly courseComboRelationsModel: Repository<CourseComboRelations>,
		@InjectRepository(CourseComOffRelations)
		private readonly courseComOffRelationsModel: Repository<CourseComOffRelations>,
		@InjectRepository(Transactions)
		private readonly transactionsModel: Repository<Transactions>,
		@InjectRepository(BackendUsers)
		private readonly backendUsersModel: Repository<BackendUsers>,
		@InjectRepository(AppHomeLayouts)
		private readonly courseDetailLayoutsModel: Repository<AppHomeLayouts>,
		@Inject(REDIS_CLIENT)
		private readonly redis: Redis,
	) {}

	async courseDetails(req: any) {
		let cachedDataKey = `course_details_${req.course_id}`;
		let cachedDataKeyTTL = 60; // 1 minute
		let cachedData = await this.redis.get(cachedDataKey);
		// if (cachedData) {
		//     return {data:JSON.parse(cachedData),resKey:"COURSE.CACHED_COURSE_DETAILS"}
		// }

		let course = await this.courseMasterModel.findOne({
			select: [
				'id',
				'title',
				'description',
				'thumbnail',
				'mrp',
				'offer_price',
				'shipping_charge',
				'course_type',
				'tax_rate',
				'info',
				'faculties',
				'duration_type',
				'days',
				'start_date',
				'end_date',
			],
			where: { app_id: APP_ID, is_deleted: 0, id: req.course_id },
		});

		if (!course) return { data: [], resKey: 'NOT_FOUND' };
		let includes: any = {};
		if (course.info) {
			includes = course.info;
			delete course.info;
		}

		let layoutData: any[] = [];
		let courseDetailLayouts = await this.courseDetailLayoutsModel.find({
			where: { app_id: APP_ID, status: '1', type: 2 },
			order: { position: 'ASC' },
		});
		// console.log('courseDetailLayouts',courseDetailLayouts);
		if (courseDetailLayouts.length > 0) {
			for (const layout of courseDetailLayouts) {
				// console.log('layout',layout);
				if (layout.layout_type == 'details') {
					// 1
					layoutData.push({
						layout_type: layout.layout_type,
						layout_title: layout.layout_title,
						layout_data: [course],
					});
				} else if (layout.layout_type == 'includes') {
					// 2
					layoutData.push({
						layout_type: layout.layout_type,
						layout_title: layout.layout_title,
						layout_data: includes,
					});
				} else if (layout.layout_type == 'related_courses') {
					// 3
					layoutData.push({
						layout_type: layout.layout_type,
						layout_title: layout.layout_title,
						layout_data: await this.relatedCourseList(req),
					});
				} else if (layout.layout_type == 'packages') {
					// 4
					layoutData.push({
						layout_type: layout.layout_type,
						layout_title: layout.layout_title,
						layout_data: await this.coursepackages(req),
					});
				} else if (layout.layout_type == 'faqs') {
					// 5
					layoutData.push({
						layout_type: layout.layout_type,
						layout_title: layout.layout_title,
						layout_data: await this.courseFaqs(req),
					});
				} else if (layout.layout_type == 'educators') {
					// 6
					console.log('course.faculties', course.faculties);
					layoutData.push({
						layout_type: layout.layout_type,
						layout_title: layout.layout_title,
						layout_data: await this.courseTeacherList(course.faculties),
					});
				} else if (layout.layout_type == 'reviews') {
					// 7
					layoutData.push({
						layout_type: layout.layout_type,
						layout_title: layout.layout_title,
						layout_data: await this.courseReviewSummary(req),
					});
				} else {
					layoutData.push({
						layout_type: layout.layout_type,
						layout_title: layout.layout_title,
						layout_data: [],
					});
				}
			}
		}

		let coursedetails = [
			{
				title: 'Overview',
				type: 'overview',
				data: layoutData,
			},
			{
				title: 'Content',
				type: 'content',
				data: [],
			},
		];
		this.redis.set(cachedDataKey, JSON.stringify(coursedetails), 'EX', cachedDataKeyTTL);
		return { data: coursedetails, resKey: 'COURSE.COURSE_DETAILS' };
	}

	async coursepackages(req: any) {
		const query = `SELECT
          cm.id,
          cm.title,
          cm.thumbnail,
          'combo' AS package_type,
          NULL AS validity
        FROM course_masters cm
        WHERE cm.id IN (
          SELECT combo_course_id FROM course_combo_relations 
          WHERE app_id = ? AND course_id = ?
        )
        UNION ALL
        SELECT 
          cm2.id,
          cm2.title,
          cm2.thumbnail,
          'compoff' AS package_type,
          cr.validity
        FROM course_masters cm2
        INNER JOIN course_comp_off_relations cr ON cm2.id = cr.compoff_course_id
        WHERE cr.app_id = ? AND cr.course_id = ?;`;
		const mergedCourses = await this.courseMasterModel.query(query, [APP_ID, req.course_id, APP_ID, req.course_id]);

		if (mergedCourses.length > 0) {
			return mergedCourses;
		} else {
			return [];
		}
	}

	async courseFaqs(req: any) {
		let faqs = await this.coursefaqsModel.find({
			where: { app_id: APP_ID, course_id: req.course_id },
		});
		if (faqs.length > 0) {
			return faqs;
		} else {
			return [];
		}
	}

	async relatedCourseList(req: any) {
		let relatedCourse = await this.relatedCoursesModel.find({
			where: { app_id: APP_ID, course_id: req.course_id },
		});
		if (relatedCourse.length > 0) {
			const relatedCourseIds = relatedCourse.map((item) => item.related_course_id);
			return await this.courseMasterModel.findByIds(relatedCourseIds);
		} else {
			return [];
		}
	}

	async courseReviewSummary(req: any) {
		const reviews_query = `SELECT 
                                  ROUND(AVG(rating),1) AS average_rating,
                                  COUNT(*) AS review_count,
                                  SUM(CASE WHEN rating = 5 THEN 1 ELSE 0 END) AS star_5,
                                  SUM(CASE WHEN rating = 4 THEN 1 ELSE 0 END) AS star_4,
                                  SUM(CASE WHEN rating = 3 THEN 1 ELSE 0 END) AS star_3,
                                  SUM(CASE WHEN rating = 2 THEN 1 ELSE 0 END) AS star_2,
                                  SUM(CASE WHEN rating = 1 THEN 1 ELSE 0 END) AS star_1
                              FROM reviews
                              WHERE app_id = ? AND target_id = ? AND target_type = 'course';`;
		const reviewsStats = await this.reviewsModel.query(reviews_query, [APP_ID, req.course_id]);

		if (reviewsStats.length > 0) {
			const list = await this.getCourseReviews({ course_id: req.course_id, limit: 2 });
			return [
				{
					summary: {
						star_5: reviewsStats[0].star_5 || 0,
						star_4: reviewsStats[0].star_4 || 0,
						star_3: reviewsStats[0].star_3 || 0,
						star_2: reviewsStats[0].star_2 || 0,
						star_1: reviewsStats[0].star_1 || 0,
					},
					average_rating: reviewsStats[0].average_rating || 0,
					review_count: (reviewsStats[0].review_count || 0) + ' Reviews',
					list: list.data || [],
				},
			];
		} else {
			return [];
		}
	}

	async courseTeacherList(faculties: any) {
		if (faculties) {
			return await this.backendUsersModel.findByIds(faculties.split(','));
		} else {
			return [];
		}
	}

	async saveCourseReviews(req: any) {
		let timestamp = Math.floor(Date.now() / 1000);
		await this.reviewsModel.upsert(
			{
				app_id: APP_ID,
				user_id: USER_ID,
				target_id: req.target_id,
				target_type: req.target_type || 'course',
				rating: req.rating ?? 5,
				review: req.review ?? '',
				updated_at: timestamp,
				created_at: timestamp, // optional, only used on insert
			},
			['user_id', 'target_type', 'target_id'], // unique constraint columns
		);
		return { data: [], resKey: 'COURSE.REVIEW_SAVED' };
	}

	async getCourseReviews(req: any, limit = 10) {
		const qb = this.reviewsModel
			.createQueryBuilder('r')
			.leftJoinAndSelect('users', 'u', 'u.id = r.user_id')
			.select([
				'r.id      AS id',
				'r.user_id AS user_id',
				'u.name    AS name',
				'r.rating  AS rating',
				'r.review  AS review',
			])
			.where('r.target_type = :type', { type: 'course' })
			.andWhere('r.target_id  = :cid', { cid: req.course_id })
			.orderBy('r.rating', 'DESC');

		/* conditional pagination (same helper) */
		if (req.page > 0) attachPagination(qb, req.page);

		const rows = await qb.getRawMany();
		if (!rows.length) return { data: [], resKey: 'NOT_FOUND' };
		return { data: rows, resKey: 'COURSE.REVIEW_LIST' };
	}

	async getCourseReviews_old(req: any, limit = 10) {
		const reviews = await this.reviewsModel.find({
			where: { target_type: 'course', target_id: req.course_id },
			relations: ['userdetails'], // auto LEFT JOIN users ON reviews.user_id = users.id
			order: { rating: 'DESC' },
			take: limit,
		});
		// Map to desired frontend JSON
		const re = reviews.map((r) => ({
			id: r.id,
			user_id: r.userdetails.id.toString(),
			name: r.userdetails.name,
			rating: r.rating,
			review: r.review,
			profile: '',
		}));
		return { data: re, resKey: 'COURSE.REVIEW_LIST' };
	}

	async comboCourseList(req: any) {
		const comboCourse = this.courseComboRelationsModel
			.createQueryBuilder('ccr')
			.leftJoinAndSelect('course_masters', 'cm', 'cm.id = ccr.combo_course_id')
			.select(this.aliasSelect(['id', 'combo_course_id'], 'ccr'))
			.addSelect(this.aliasSelect(['title', 'thumbnail'], 'cm'))
			.where('ccr.app_id = :app_id', { app_id: APP_ID })
			.andWhere('ccr.course_id = :course_id', { course_id: req.course_id });
		if (req.page > 0) attachPagination(comboCourse, req.page);
		const comboCoursesDetails = await comboCourse.getRawMany();
		if (Object.keys(comboCoursesDetails).length === 0) {
			return { data: [], resKey: 'NOT_FOUND' };
		} else {
			return { data: comboCoursesDetails, resKey: 'COURSE.COMBO_COURSE_LIST' };
		}
	}

	async compoffCourseList(req: any) {
		const qb = this.courseComOffRelationsModel
			.createQueryBuilder('cor')
			.leftJoinAndSelect('course_masters', 'cm', 'cm.id = cor.compoff_course_id')
			.select([
				'cm.id        AS id',
				'cm.title     AS title',
				'cm.thumbnail AS thumbnail',
				'CONCAT(cor.validity," Days") AS validity',
			])
			.where('cor.app_id   = :appId', { appId: APP_ID })
			.andWhere('cor.course_id = :courseId', { courseId: req.course_id });

		/* conditional pagination (same helper you already have) */
		if (req.page > 0) attachPagination(qb, req.page);
		const rows = await qb.getRawMany();
		if (!rows.length) return { data: [], resKey: 'NOT_FOUND' };
		/* shape is already {id, title, thumbnail, validity} – no extra merge needed */
		return { data: rows, resKey: 'COURSE.COMPOFF_COURSE_LIST' };
	}

	async compoffCourseList_old(req: any) {
		let mergedCourses = {};
		let compoffCoursesDetails = {};
		let compoffCourse = await this.courseComOffRelationsModel.find({
			where: { app_id: APP_ID, course_id: req.course_id },
		});
		if (compoffCourse.length > 0) {
			const compoffCourseIds = compoffCourse.map((item) => item.compoff_course_id);
			const compoffCoursesDetails = await this.courseMasterModel.find({
				where: { id: In(compoffCourseIds) },
				select: ['id', 'title', 'thumbnail'],
			});
			mergedCourses = compoffCoursesDetails.map((course) => {
				const match = compoffCourse.find((rel) => {
					return String(rel.compoff_course_id) === String(course.id); // remove String() for proper type match
				});
				return {
					...course,
					validity: match ? match.validity : null,
				};
			});
		}
		if (Object.keys(mergedCourses).length === 0) {
			return { data: [], resKey: 'NOT_FOUND' };
		} else {
			return { data: mergedCourses, resKey: 'COURSE.COMPOFF_COURSE_LIST' };
		}
	}

	async getCourses(req: any) {
		const query = this.courseMasterModel
			.createQueryBuilder('cm')
			.leftJoinAndSelect(
				'transactions',
				't',
				't.item_id = cm.id AND t.transaction_status = 1 AND t.user_id = :userId',
				{ userId: USER_ID },
			)
			.select(
				this.aliasSelect(
					[
						'id',
						'title',
						'thumbnail',
						'mrp',
						'offer_price',
						'shipping_charge',
						'course_type',
						'tax_rate',
						'duration_type',
						'days',
						'start_date',
						'end_date',
					],
					'cm',
				),
			)
			.addSelect('IFNULL(t.id, 0) AS is_purchased, t.valid_from, (t.valid_to+t.extend_seconds) AS valid_to')
			.where('cm.app_id = :appId AND cm.is_deleted = 0 AND cm.publish = 1', { appId: APP_ID, userId: USER_ID });
		// Add keyword search conditionally
		if (req.keyword && req.keyword.trim()) {
			query.andWhere('(cm.title LIKE :keyword)', { keyword: `%${req.keyword}%` });
		}
		if (req.page > 0) attachPagination(query, req.page);
		const courses = await query.getRawMany();
		if (courses.length > 0) {
			let course_list_data = [
				{
					layout_type: 'description_layout',
					layout_title: 'About Courses',
					list: [
						{
							description:
								'Explore our wide range of courses designed to help you achieve your learning goals.',
						},
					],
				},
				{
					layout_type: 'course_list_layout',
					layout_title: 'All Courses',
					list: courses,
				},
			];

			return { data: course_list_data, resKey: 'COURSE.COURSE_LIST' };
		} else {
			return { data: [], resKey: 'NOT_FOUND' };
		}
	}

	async getmyCourses() {
		const transactions = await this.transactionsModel.find({
			where: { user_id: USER_ID, app_id: APP_ID, transaction_status: '1' },
			select: ['id', 'item_id', 'item_name', 'item_price', 'tax', 'created_at', 'valid_from', 'valid_to'],
		});
		if (transactions.length === 0) {
			return { data: [], resKey: 'NOT_FOUND' };
		} else {
			return { data: transactions, resKey: 'COURSE.MY_COURSES' };
		}
	}

	async getmyOrders() {
		const transactions = await this.transactionsModel.find({
			where: {
				user_id: USER_ID,
				app_id: APP_ID,
				transaction_status: '1',
				valid_to: MoreThan(Math.floor(Date.now() / 1000)),
			},
			select: ['id', 'item_id', 'item_name', 'item_price', 'tax', 'created_at', 'valid_from', 'valid_to'],
		});
		if (transactions.length === 0) {
			return { data: [], resKey: 'NOT_FOUND' };
		} else {
			return { data: transactions, resKey: 'COURSE.MY_ORDERS' };
		}
	}

	aliasSelect(fields: string[], alias: string) {
		return fields.map((f) => `${alias}.${f} AS ${f}`);
	}
}
