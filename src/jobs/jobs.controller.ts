import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { JobsService } from './jobs.service';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('jobs')
@UseGuards(JwtAuthGuard)
export class JobsController {
    constructor(private readonly jobsService: JobsService) { }

    @Post()
    create(@Request() req: any, @Body() createJobDto: CreateJobDto) {
        return this.jobsService.create(createJobDto, req.user.userId);
    }

    @Get()
    findAll(@Request() req: any) {
        return this.jobsService.findAll(req.user);
    }

    @Get(':id')
    findOne(@Request() req: any, @Param('id') id: string) {
        return this.jobsService.findOne(+id, req.user);
    }

    @Patch(':id')
    update(@Request() req: any, @Param('id') id: string, @Body() updateJobDto: UpdateJobDto) {
        return this.jobsService.update(+id, updateJobDto, req.user);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.jobsService.remove(+id);
    }
}
