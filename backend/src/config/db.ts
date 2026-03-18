import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

export const pool = new Pool({
  host: process.env.DATABASE_URL,
  port: 5432,
  user: "postgres",
  password: "root",
  database: "ai_research"
});