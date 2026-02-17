import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JobsService {
    constructor(private prisma: PrismaService) { }

    async create(createJobDto: CreateJobDto, userId: number) {
        const { loadDescription, loadWeight, ...jobData } = createJobDto;

        return this.prisma.job.create({
            data: {
                ...jobData,
                userId,
                loads: loadDescription ? {
                    create: {
                        description: loadDescription,
                        weight: loadWeight
                    }
                } : undefined
            },
            include: { loads: true }
        });
    }

    findAll(user: any) {
        if (user.role === 'ADMIN') {
            return this.prisma.job.findMany({ include: { loads: true, user: true } });
        }
        return this.prisma.job.findMany({
            where: { userId: user.sub },
            include: { loads: true }
        });
    }

    async findOne(id: number, user: any) {
        const job = await this.prisma.job.findUnique({
            where: { id },
            include: { loads: true, user: true }
        });

        if (!job) throw new NotFoundException(`Job #${id} not found`);

        if (user.role !== 'ADMIN' && job.userId !== user.sub) {
            throw new ForbiddenException("You can only view your own jobs");
        }

        return job;
    }

    async update(id: number, updateJobDto: UpdateJobDto, user: any) {
        if (user.role !== 'ADMIN') {
            // Customers might update only if PENDING? For now restrict to Admin for status
            throw new ForbiddenException("Only admins can update job status");
        }
        return this.prisma.job.update({
            where: { id },
            data: updateJobDto,
        });
    }

    remove(id: number) {
        return this.prisma.job.delete({ where: { id } });
    }
}
