const { getPool } = require('../db.js');
const createOrdersTable = async (req, res) => {
  try {
    const pool = getPool();
    const query = `
      CREATE TABLE IF NOT EXISTS orders (
        order_id SERIAL PRIMARY KEY,
        customer_id INTEGER REFERENCES users(user_id),
        product_id INTEGER REFERENCES products(product_id),
        quantity INTEGER NOT NULL ,
        order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status VARCHAR(50) DEFAULT 'pending'
      );
    `;
      await pool.query(query);
      console.log("orders table created successfully");
  } catch (error) {
    console.error('Error in creating orders table:', error);
    return error;
    if (res) {
      res.status(500).send("Error creating orders table");
    }
  }
};

module.exports ={createOrdersTable};
