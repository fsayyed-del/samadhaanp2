import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from 'pg';

const connectionString =
  process.env.DATABASE_URL || 'postgresql://postgres@localhost:5432/alliance_field_forms';

export const pgPool = new Pool({
  connectionString,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

export class PostgresService {
  /**
   * Health check reporting connectivity and table status without exposing secrets.
   */
  static async checkHealth(): Promise<{
    configured: boolean;
    connected: boolean;
    database: string;
    tablesFound: number;
    latencyMs: number;
    error?: string;
  }> {
    const start = Date.now();
    try {
      const client = await pgPool.connect();
      try {
        const res = await client.query(`
          SELECT 
            current_database() AS db_name,
            COUNT(*)::int AS table_count
          FROM information_schema.tables 
          WHERE table_schema = 'public'
        `);
        const row = res.rows[0];
        return {
          configured: Boolean(connectionString),
          connected: true,
          database: row.db_name,
          tablesFound: row.table_count,
          latencyMs: Date.now() - start,
        };
      } finally {
        client.release();
      }
    } catch (err: any) {
      return {
        configured: Boolean(connectionString),
        connected: false,
        database: 'unreachable',
        tablesFound: 0,
        latencyMs: Date.now() - start,
        error: err.message || 'Unable to establish database connection',
      };
    }
  }

  /**
   * Execute query with pooled client.
   */
  static async query<R extends QueryResultRow = any>(
    text: string,
    params?: any[]
  ): Promise<QueryResult<R>> {
    return pgPool.query<R>(text, params);
  }

  /**
   * Execute transactional operation with automatic rollback on error.
   */
  static async transaction<T>(callback: (client: PoolClient) => Promise<T>): Promise<T> {
    const client = await pgPool.connect();
    try {
      await client.query('BEGIN');
      const result = await callback(client);
      await client.query('COMMIT');
      return result;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}
