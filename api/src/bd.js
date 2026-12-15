import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'my_little_pet',
  dateStrings: true,
  waitForConnections: true,
  connectionLimit: 10,
});