import { Controller, Get,Res } from '@nestjs/common';
// import { AppService } from './app.service';
import { exec } from 'child_process';
import { ApiTags, ApiBody, ApiOperation, ApiResponse, ApiExcludeEndpoint} from '@nestjs/swagger';



@Controller()
export class AppController {
  // constructor(private readonly appService: AppService) {}
  constructor() {}

    @ApiExcludeEndpoint()
    @ApiOperation({ summary: 'Restricted API Don\'t use this, for backend use only' })
    @Get('restart-pm2')
    async restartPm2() {
      exec('pm2 restart all', (error, stdout, stderr) => {
        if (error) {
          console.error('Error restarting PM2:', error.message);
          return {
            data: [],
            "resKey": "HEALTHY"
          };
        }
        if (stderr) {
          console.error('PM2 stderr:', stderr);
        }
        console.log('PM2 restarted:\n', stdout);
        return {
            data: [],
            "resKey": "HEALTHY"
          };
      });
    }

  @ApiOperation({ summary: 'Health Check' })
  @Get('health')
  async health() {
     return {
      data:{},
      "resKey":"HEALTHY"
    }
  }
}
