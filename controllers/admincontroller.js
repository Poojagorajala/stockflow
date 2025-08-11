const {getPool} = require('../db.js')
const bcrypt=require('bcrypt');

//the Signup form
const signupform = async (req, res) => {
  const { user_name, user_email, password } = req.body; 
  try {
    const pool = getPool();
    let role = '';
    if (user_email.endsWith('@admin.in')) {
      role = 'admin';
    } else if (user_email.endsWith('@vendor.in')) {
      role = 'vendor';
    } else if (user_email.endsWith('@customer.in')) {
      role = 'customer';
    } else {
      return res.status(400).send('Invalid email type other than 3 types');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
  const query = `
      INSERT INTO users(user_name, user_email, password, role)
       VALUES ($1, $2, $3, $4)
       RETURNING *`;
  const result = await pool.query(query, [user_name, user_email, hashedPassword, role]);
   if (result.rows.length === 0) {
      return res.status(500).send('Signup failed');
    }

    res.redirect('/users/login');
  } catch (error) {
  console.error('Error in signuo page:', error.message);
  return res.status(500).send('Server Error');
}

    
};


//the login form
const loginform = async (req, res) => {
  console.log('req.body:', req.body); 
  const { user_email, password } = req.body;
  console.log("entering into the loginform")

  try {
    const pool = getPool();
    const query = `SELECT * FROM users WHERE user_email = $1`;
    const result = await pool.query(query, [user_email]);
    const user = result.rows[0];

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).send('Invalid credentials');
    }
    req.session.user = user;
     switch (user.role) {
      case 'admin': {
        const vendorResult = await pool.query(`SELECT * FROM users WHERE role = 'vendor'`);
        const vendors = vendorResult.rows;

        const productsResult = await pool.query('SELECT * FROM products');
        const products = productsResult.rows;

        const ordersResult = await pool.query('SELECT * FROM orders');
        const orders = ordersResult.rows;

        return res.render('user_admin', { user, vendors, products, orders });
      }

      case 'vendor': {
        const productResult = await pool.query(
          `SELECT * FROM products WHERE vendor_id = $1`,
          [user.user_id]
        );
        const products = productResult.rows;

        return res.render('user_vendor', { user, products });
      }

      case 'customer': {
        const productsResult = await pool.query('SELECT * FROM products');
        const products = productsResult.rows;

        const ordersResult = await pool.query(
          `SELECT o.*, p.product_name 
           FROM orders o 
           JOIN products p ON o.product_id = p.product_id 
           WHERE customer_id = $1`,
          [user.user_id]
        );
        const orders = ordersResult.rows;
        return res.render('customer_home', { user, products, orders });
      }
        default:
        return res.status(403).send('Unknown user role');
    }
  }catch (error) {
  console.error('Error in login page:', error.message);
  return res.status(500).send('Server Error');
}

};

//the home page
const homepage = async (req, res) => {
  const user = req.session.user;
  if (!user) return res.redirect('/users/login');
   const pool = getPool();
   try {
    switch (user.role) {
      case 'admin': {
        const productsResult = await pool.query('SELECT * FROM products');
        const ordersResult = await pool.query('SELECT * FROM orders');

        return res.render('allproducts', {
          products: productsResult.rows,
          orders: ordersResult.rows
        });
      }

      case 'vendor': {
        const productResult = await pool.query(
          'SELECT * FROM products WHERE vendor_id = $1',
          [user.user_id]
        );

        return res.render('user_vendor', {
          user,
          products: productResult.rows
        });
      }

      case 'customer': {
        const productsResult = await pool.query('SELECT * FROM products');
        const ordersResult = await pool.query(
          `SELECT o.*, p.product_name 
           FROM orders o 
           JOIN products p ON o.product_id = p.product_id 
           WHERE o.customer_id = $1`,
          [user.user_id]
        );
        
        return res.render('customer_home', {
          user,
          products: productsResult.rows,
          orders: ordersResult.rows
        });
      }
      default:
        return res.status(403).send('Unauthorized access');
    }
  } catch (error) {
  console.error('Error in home page:', error.message);
  return res.status(500).send('Server Error');
}

    
  }

//the logout form
const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      // console.error('Error during logout:', err);
      throw err
      return res.status(500).send('Could not log out');
    }
    res.redirect('/users/login');
  });
};

module.exports={signupform,loginform,logout,homepage};




