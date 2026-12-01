import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import type { Job } from './job';
import { JobsService } from './jobs.service';

@Controller('jobs')
export class JobsController {

    constructor(private readonly jobsService: JobsService) {}
    @Get()
    findAll(@Query('company') company?: string) : Job[] {
        return this.jobsService.findAll(company);
    }

    @Get(':id')
    findOne(@Param('id') id: string) : Job {
        return this.jobsService.findOne(Number(id));
    }
    @Post()
    create(@Body() job: Omit<Job, 'id'>): Job {
        return this.jobsService.create(job);
    }
}
