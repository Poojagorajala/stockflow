const { getPool } =require('../db');

const orderForm = async (req, res) => {
  const customer = req.session.user;
   if (!customer) {
    return res.status(401).send("Unauthorized Please login first.");
  }
   try {
    const pool = getPool();
    const result = await pool.query('SELECT * FROM products');
    const products = result.rows;
     res.render('createorder', { products }); 
  } catch (error) {
    console.error("Error fetching products:", error.message);
    res.status(500).send("Server Error");
  }
};

const createOrder = async (req, res) => {
  const { product_id, quantity, status } = req.body;
  const customer = req.session.user;
  if (!customer) {
    return res.status(401).send("Unauthorized: Please login first.");
  }
  console.log("req.body:", req.body);
 if (!product_id || isNaN(quantity) || quantity <= 0) {
    return res.status(400).send("Invalid product_id or quantity. Quantity must be a positive number.");
  }
 try {
    const pool = getPool();
    const orderStatus = status || 'Pending';
    await pool.query(
      `INSERT INTO orders (customer_id, product_id, quantity, status)
       VALUES ($1, $2, $3, $4)`,
      [customer.user_id, product_id, quantity, orderStatus]
    );
    res.redirect('/orders/all');
   } 
   catch (error) {
     console.error("Error in createOrder:", error.message);
    res.status(500).send("Server Error");
  }
};

const getAllOrders = async (req, res) => {
  const pool = getPool();
  const result = await pool.query(`
    SELECT o.order_id, u.user_name AS customer, 
    p.product_name, o.quantity, o.status, o.order_date
    FROM orders o
    JOIN users u ON o.customer_id = u.user_id
    JOIN products p ON o.product_id = p.product_id
  `);
  res.render('allorders', { orders: result.rows });
};

const editOrderForm = async (req, res) => {
  const { id } = req.params;
  const pool = getPool();
  const order = await pool.query('SELECT * FROM orders WHERE order_id = $1', [id]);
  const products = await pool.query('SELECT * FROM products');
  res.render('editorder', {
    order: order.rows[0],
    products: products.rows
  });
};

const updateOrder = async (req, res) => {
  const { id } = req.params;
  const { product_id, quantity } = req.body;
  const pool = getPool();
   await pool.query(
    `UPDATE orders SET product_id = $1, quantity = $2 WHERE order_id = $3`,
    [product_id, quantity, id]
  );
  res.redirect('/orders/all');
};

const deleteOrder = async (req, res) => {
  const { id } = req.params;
  const pool = getPool();
  await pool.query('DELETE FROM orders WHERE order_id = $1', [id]);
  res.redirect('/orders/all');
};

module.exports = {orderForm,createOrder,getAllOrders,editOrderForm,updateOrder,deleteOrder};
