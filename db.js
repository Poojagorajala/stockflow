const { Pool } = require('pg');
let pool;

const setupdatabase = async () => {
  const tempPool = new Pool({
    user: 'postgres',
    host: 'localhost',
    password: 'pooja',
    port: 5432,
    database: 'postgres'  
  });
 try {
    await tempPool.query('CREATE DATABASE taskchain');
     console.log(" Database 'taskchain' created successfully");
  } catch (error) {
    if (error.code === '42P04') {
       console.log(" Database 'taskchain' already exists");
      return error
    } else {
      console.error(" Error creating database:", error.message);
    }
  } finally {
    await tempPool.end();
  }
  pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'taskchain', 
    password: 'pooja',
    port: 5432
  });

  try {
    await pool.query('SELECT NOW()');
     console.log('Connected to taskchain database');
  } catch (err) {
    console.error(' Failed to connect to taskchain:', err.message);
    return err;
  }
};
const getPool = () => pool;
module.exports = {
  setupdatabase,
  getPool
};
