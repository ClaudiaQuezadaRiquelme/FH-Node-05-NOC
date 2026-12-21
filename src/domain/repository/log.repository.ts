import { LogEntity, LogSeverityLevel } from '../entities/log.entities';

export abstract class LogRepository {
    abstract saveLog( los: LogEntity ): Promise<void>;
    abstract getLogs( severityLevel: LogSeverityLevel ): Promise<LogEntity[]>;
}