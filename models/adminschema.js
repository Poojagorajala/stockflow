const {getPool}=require('../db.js')

const createuserstable=async()=>{
    try{
   const pool=getPool();
   const query=`
   CREATE TABLE IF NOT EXISTS users (
    user_id SERIAL PRIMARY KEY,
    user_name VARCHAR(50) NOT NULL,
    user_email VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) CHECK (role IN ('admin', 'vendor', 'customer')) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;
       const result=await pool.query(query);
     console.log("users table is created successfully");
    }catch(error){
        console.error("error in creating the users table",error.message);
        throw error;
       
    }
}
module.exports={createuserstable};