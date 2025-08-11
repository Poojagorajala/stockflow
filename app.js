const express = require('express');
const path = require('path');
const session = require('express-session');

const { setupdatabase } = require('./db');
const { createuserstable } = require('./models/adminschema');
const { createProductTable } = require('./models/productsschema');
const { createOrdersTable } = require('./models/ordersschema');
const { createordersfeedback } = require('./models/ordersfeedbackschema');

const userRouter = require('./routes/adminroute');
const productRouter = require('./routes/productroute');
const orderRouter = require('./routes/orderroute');
const feedbackRouter = require('./routes/feedbackroute');

const app = express();
const PORT = 3000;

// Middleware setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/image', express.static(path.join(__dirname, 'public/image')));

app.use(session({
  secret: 'mysecretkey',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Custom Middleware Functions
app.isAuthenticated = function (req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  return res.status(401).send("Unauthorized: Please login first.");
};

app.isVendor = function (req, res, next) {
  const user = req.session.user;
  if (user && user.email && user.email.endsWith('@vendor.in')) {
    return next();
  }
  return res.status(403).send("Access denied: Vendor access only.");
};

// Routes
app.use('/users', userRouter);
app.use('/products', productRouter);
app.use('/orders', orderRouter);
app.use('/order', feedbackRouter); 

// Start server
(async () => {
  try {
    await setupdatabase();
    await createuserstable();
    await createProductTable();
    await createOrdersTable();
    await createordersfeedback();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    return error
  }
})();

module.exports=app;