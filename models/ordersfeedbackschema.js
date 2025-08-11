const {getPool}=require('../db.js')
const createordersfeedback=async(req,res)=>{
    try{
     const pool=getPool();
     const query=`
     CREATE TABLE IF NOT EXISTS order_feedback (
        feedback_id SERIAL PRIMARY KEY,
        order_id INT REFERENCES orders(order_id) ON DELETE CASCADE,
         rating INT CHECK (rating >= 1 AND rating <= 5),
        comment TEXT,
         feedback_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;
await pool.query(query);
 console.log("the feedback table is created successfully")

    }catch(error){
        return error
    }
}
module.exports={createordersfeedback};