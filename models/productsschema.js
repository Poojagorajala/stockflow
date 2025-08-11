const { getPool }=require('../db.js');
const createProductTable = async () => {
  try {
    const pool = getPool();
    const query = `
      CREATE TABLE IF NOT EXISTS products (
        product_id SERIAL PRIMARY KEY,
        product_name VARCHAR(20) NOT NULL,
        category TEXT NOT NULL,
        region TEXT NOT NULL,
        status TEXT DEFAULT 'Warehouse',
        quantity INT NOT NULL,
        vendor_id INT REFERENCES users(user_id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        upload_image text
      );
    `;

    await pool.query(query);
     console.log(" The products table was created successfully");
  } catch (error) {
    console.error(' Error in creating the products table:', error.message);
    throw error;
    
  }
};

module.exports ={createProductTable};
