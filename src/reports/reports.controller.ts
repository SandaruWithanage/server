import { Controller, Get, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('reports')
@UseGuards(JwtAuthGuard)
export class ReportsController {
    constructor(private readonly reportsService: ReportsService) { }

    @Get('summary')
    getSummary(@Request() req: any) {
        if (req.user.role !== 'ADMIN') throw new ForbiddenException('Admin access required');
        return this.reportsService.getSummary();
    }
}
