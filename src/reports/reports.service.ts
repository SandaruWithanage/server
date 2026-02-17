import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportsService {
    constructor(private prisma: PrismaService) { }

    async getSummary() {
        const totalJobs = await this.prisma.job.count();
        const pendingJobs = await this.prisma.job.count({ where: { status: 'PENDING' } });
        const completedJobs = await this.prisma.job.count({ where: { status: 'COMPLETED' } });
        const totalCustomers = await this.prisma.user.count({ where: { role: 'CUSTOMER' } });

        return {
            totalJobs,
            pendingJobs,
            completedJobs,
            totalCustomers
        };
    }
}
