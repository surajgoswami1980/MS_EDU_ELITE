import { Logger, QueryRunner } from 'typeorm';

export class FullQueryLogger implements Logger {
  logQuery(query: string, parameters?: any[], queryRunner?: QueryRunner) {
    let sql = query;

    if (parameters && parameters.length) {
      parameters.forEach(param => {
        const value =
          typeof param === 'string'
            ? `'${param.replace(/'/g, "\\'")}'`
            : param === null
            ? 'NULL'
            : param;
        sql = sql.replace('?', value);
      });
    }

    console.log('🧠 Executed SQL:', sql);
  }

  logQueryError(error: string, query: string, parameters?: any[], queryRunner?: QueryRunner) {
    console.error('❌ Query Error:', query, parameters, error);
  }

  logQuerySlow(time: number, query: string, parameters?: any[], queryRunner?: QueryRunner) {
    console.warn('⚠️ Slow Query Detected:', time, 'ms', query);
  }

  logSchemaBuild(message: string, queryRunner?: QueryRunner) {}
  logMigration(message: string, queryRunner?: QueryRunner) {}
  log(level: 'log' | 'info' | 'warn', message: any, queryRunner?: QueryRunner) {}
}
