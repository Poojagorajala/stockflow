const request = require('supertest');
const express = require('express');
const session = require('express-session');
const productRoute = require('./routes/productroute');  

jest.mock('./controllers/productcontroller', () => ({
  createproductForm: jest.fn((req, res) => res.status(200).send('Create product form')),
  createproduct: jest.fn((req, res) => res.status(201).send('Product created')),
  getAllproducts: jest.fn((req, res) => res.status(200).send('All products')),
  editproductform: jest.fn((req, res) => res.status(200).send('Edit product form')),
  updateProduct: jest.fn((req, res) => res.status(200).send('Product updated')),
  deleteProduct: jest.fn((req, res) => res.status(200).send('Product deleted')),
}));

describe('Product Routes', () => {
  let app;

  beforeAll(() => {
    app = express();
    app.use(express.urlencoded({ extended: false }));
    app.use(express.json());
    app.use(session({ secret: 'testsecret', resave: false, saveUninitialized: true }));
    app.use('/products', productRoute);
  });

  test('GET /products/create', async () => {
    const res = await request(app).get('/products/create');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Create product form');
  });

  test('POST /products/create', async () => {
    const res = await request(app).post('/products/create').send({ name: 'Product 1' });
    expect(res.statusCode).toBe(201);
    expect(res.text).toBe('Product created');
  });


  test('GET /products/all - should get all products', async () => {
    const res = await request(app).get('/products/all');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('All products');
  });

  test('GET /products/update/:id - should render edit product form', async () => {
    const res = await request(app).get('/products/update/123');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Edit product form');
  });

  test('POST /products/update/:id - should update product', async () => {
    const res = await request(app)
      .post('/products/update/123')
      .field('someField', 'someValue')
      .attach('file', Buffer.from('dummy file content'), 'testfile.jpg');

    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Product updated');
  });

  test('POST /products/delete/:id - should delete product', async () => {
    const res = await request(app).post('/products/delete/123');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Product deleted');
  });
});