import { CronJob } from "cron";

export type CronTime = string | Date;
export type OnTick = () => void;

export class CronService {
    static createJob(cronTime: CronTime, onTick: OnTick): CronJob {
        const job = CronJob.from({
            cronTime: cronTime, // '*/2 * * * * *',
            onTick: onTick , // callback
        });
        job.start();
        return job;
    }
}

