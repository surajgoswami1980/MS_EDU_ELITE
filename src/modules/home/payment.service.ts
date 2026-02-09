import { Injectable,Inject } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { AppHomeLayouts } from "./entities/app_home_layouts.entity";


@Injectable()
export class PaymentService{
    constructor(
        @InjectRepository(AppHomeLayouts)
        private readonly appHomeLayoutsModel: Repository<AppHomeLayouts>,

      
    ){}
    
}