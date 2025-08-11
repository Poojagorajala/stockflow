const request = require('supertest');
const express = require('express');
const session = require('express-session');

const admin=require('./routes/adminroute')

jest.mock('./controllers/admincontroller', () => ({
  signupform: jest.fn((req, res) => res.status(201).send('Signup successful')),
  loginform: jest.fn((req, res) => res.status(200).send('Login successful')),
  logout: jest.fn((req, res) => res.status(200).send('Logged out')),
}));


describe('Admin Routes', () => {
  let app;

  beforeAll(() => {
    app = express();
    app.use(express.urlencoded({ extended: false }));
    app.use(express.json());
    app.use(session({ secret: 'testsecret', resave: false, saveUninitialized: true }));
    app.set('view engine', 'ejs'); 
    app.use('/users', admin);
  });

  test('GET /users/signup should render signup page', async () => {
    const res = await request(app).get('/users/signup');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('<h1>Signup Page</h1>'); 
  });

  test('POST /users/signup should call signupform', async () => {
    const res = await request(app).post('/users/signup').send({ email: 'test@admin.in', password: '1234' });
    expect(res.statusCode).toBe(201);
    expect(res.text).toBe('Signup successful');
  });

  test('GET /users/login should render login page', async () => {
    const res = await request(app).get('/users/login');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('<h1>Login</h1>');
  });

  test('POST /users/login should call loginform', async () => {
    const res = await request(app).post('/users/login').send({ email: 'test@admin.in', password: '1234' });
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Login successful');
  });

  test('GET /users/logout should call logout', async () => {
    const res = await request(app).get('/users/logout');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Logged out');
  });
});
