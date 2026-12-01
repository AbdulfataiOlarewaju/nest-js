import { Injectable, NotFoundException } from '@nestjs/common';
import { Job } from './job';


@Injectable()
export class JobsService {
    private readonly jobs: Job[] = [
        // {
        //     id : 1,
        //     title : "Software Engineer",
        //     company : "Google",
        //     description : "Develop and maintain software applications."
        // },
        // {
        //     id : 2,
        //     title : "Data Scientist",
        //     company : "Facebook",
        //     description : "Analyze and interpret complex data to help make business decisions."
        // }
    ];

    private nextId = 1;

    findAll(company?: string): Job[] {
        if (company === undefined) {
            return this.jobs;
        }

        return this.jobs.filter(job => job.company === company);
    }

    findOne(id: number):Job {
        const job = this.jobs.find(job => job.id === id);
        if (!job) {
            throw new NotFoundException(`Job with id ${id} not found`);
        }
        return job;
    }

    create({title, company, description}: Omit<Job, 'id'>): Job {
        const Job = {id : this.nextId++, title, company, description};
        this.jobs.push(Job);
        return Job;
    }
}
