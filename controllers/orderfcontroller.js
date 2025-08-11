const {getPool} = require('../db.js');

const feedbackForm = async (req, res) => {
  const { id: order_id } = req.params;
  res.render('feedback', {orderId: order_id });
};

const submitFeedback = async (req, res) => {
  const { id: order_id } = req.params;
  const { rating, comment } = req.body;
  try {
    const pool = getPool();
    await pool.query(`INSERT INTO order_feedback (order_id, rating, comment) VALUES ($1, $2, $3)`,
      [order_id, rating, comment]
    );
    res.redirect('/orders/all'); 
  } catch (error) {
    console.error("Error in submitFeedback:", error.message);
    res.status(500).send("Server Error while submitting feedback.");
  }
};

const showCustomerHome = async (req, res) => {
const userId = req.session.user.user_id;
try {
const productsResult = await pool.query('SELECT * FROM products');
const ordersResult = await pool.query(`
SELECT o.*, p.product_name, f.message AS feedback_message, f.rating
FROM orders o
JOIN products p ON o.product_id = p.product_id
LEFT JOIN feedback f ON o.order_id = f.order_id
WHERE o.customer_id = $1
ORDER BY o.created_at DESC`, [userId]);
res.render('customer_home', {
user: req.session.user,
products: productsResult.rows,
orders: ordersResult.rows
});
} catch (err) {
  console.error(err);
  res.send('Error fetching customer data');
  }
};
module.exports={feedbackForm,submitFeedback,showCustomerHome};