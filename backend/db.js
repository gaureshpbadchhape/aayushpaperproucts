// db.js
import mysql from 'mysql2';

const pool = mysql.createPool({
  host: 'mercury.herosite.pro', 
  user: 'ychvhyxk_harish',
  password: 'Harish@1234',
  database: 'ychvhyxk_aayush'
});

export default pool.promise();
