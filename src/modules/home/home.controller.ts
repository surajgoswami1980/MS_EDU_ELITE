import { Body, Controller, Post, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { HomeService } from './home.service';
import { ApiDocs } from 'src/common/decorators/swagger_auth.decorators';

@Controller('home')
export class HomeController {
	constructor(private readonly homeService: HomeService) {}

	@ApiDocs('Get home page content', ['HOME.PAGE_DATA'])
	@Post('content')
	// @UseGuards(AuthGuard('jwt-refresh'))
	async homeContent() {
		return this.homeService.content();
	}
}
