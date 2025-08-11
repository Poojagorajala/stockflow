const request=require('supertest');
const express=require('express');
const session=require('express-session');

const orders=require('./routes/orderroute');

jest.mock('./controllers/orderController', () => ({
  orderForm: jest.fn((req, res) => res.status(200).send('Order form')),
  createOrder: jest.fn((req, res) => res.status(201).send('Order created')),
  getAllOrders: jest.fn((req, res) => res.status(200).send('All orders')),
  editOrderForm: jest.fn((req, res) => res.status(200).send('Edit order form')),
  updateOrder: jest.fn((req, res) => res.status(200).send('Order updated')),
  deleteOrder: jest.fn((req, res) => res.status(200).send('Order deleted')),
}));

describe('order Routes', () => {
  let app;

  beforeAll(() => {
    app = express();
    app.use(express.urlencoded({ extended: false }));
    app.use(express.json());
    app.use(session({ secret: 'testsecret', resave: false, saveUninitialized: true }));
    app.use('/orders', orders);
  });

  test('GET /orders/create should return order form', async () => {
    const res = await request(app).get('/orders/create');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Order form');
  });

  test('POST /orders/create should create order', async () => {
    const res = await request(app).post('/orders/create').send({ item: 'item1' });
    expect(res.statusCode).toBe(201);
    expect(res.text).toBe('Order created');
  });

  test('GET /orders/all should get all orders', async () => {
    const res = await request(app).get('/orders/all');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('All orders');
  });

test('GET /orders/edit/:id should return edit order form', async () => {
  const res = await request(app).get('/orders/edit/123');  
  expect(res.statusCode).toBe(200);
  expect(res.text).toBe('Edit order form');
});

test('POST /orders/update/:id should update order', async () => {
  const res = await request(app).post('/orders/update/123');  
  expect(res.statusCode).toBe(200);
  expect(res.text).toBe('Order updated');
});

  test('POST /orders/delete/:id should delete order', async () => {
    const res = await request(app).post('/orders/delete/123');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Order deleted');
  });
});