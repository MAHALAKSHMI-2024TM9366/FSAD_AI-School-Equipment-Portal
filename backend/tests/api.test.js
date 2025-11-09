const request = require('supertest');
const app = require('../server');

let adminToken;
let studentToken;
let createdEquipmentId;
let createdUserId;
let createdRequestId;

describe('Backend API integration tests', () => {
  test('GET /api/health should return OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('status', 'OK');
  });

  test('POST /api/auth/login (admin) should return token and user', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'admin', password: 'password' });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body).toHaveProperty('user');
    expect(res.body.user).toHaveProperty('role', 'admin');
    adminToken = res.body.token;
  });

  test('POST /api/auth/login (student) should return token', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'student1', password: 'password' });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    studentToken = res.body.token;
  });

  test('GET /api/equipment without auth should be 401', async () => {
    const res = await request(app).get('/api/equipment');
    expect(res.statusCode).toBe(401);
  });

  test('GET /api/equipment with auth should return list', async () => {
    const res = await request(app)
      .get('/api/equipment')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/equipment (admin) should create equipment', async () => {
    const res = await request(app)
      .post('/api/equipment')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Test Item', category: 'Test', condition: 'New', quantity: 2, description: 'For tests' });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('Test Item');
    createdEquipmentId = res.body.id;
  });

  test('POST /api/auth/register should create a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ username: 'testuser', email: 'testuser@school.com', password: 'password', role: 'student', name: 'Test User' });

    expect([200,201]).toContain(res.statusCode);
    expect(res.body).toHaveProperty('token');
    expect(res.body).toHaveProperty('user');
    createdUserId = res.body.user.id;
  });

  test('POST /api/requests (student) should create a request', async () => {
    const res = await request(app)
      .post('/api/requests')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({ equipmentId: createdEquipmentId || '1', dueDate: '2025-12-31', purpose: 'Testing' });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    createdRequestId = res.body.id;
  });

  test('PUT /api/requests/:id/approve (admin) should approve request', async () => {
    const res = await request(app)
      .put(`/api/requests/${createdRequestId}/approve`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('status', 'approved');
  });

  test('GET /api/users (admin) should return users list', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/users (admin) should create a user', async () => {
    const res = await request(app)
      .post('/api/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ username: 'createdByAdmin', email: 'byadmin@school.com', password: 'password', role: 'student', name: 'Created By Admin' });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    // delete the created user to keep state clean
    const deleteRes = await request(app)
      .delete(`/api/users/${res.body.id}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(deleteRes.statusCode).toBe(200);
  });

  test('GET /api/analytics/dashboard (admin) should return analytics', async () => {
    const res = await request(app)
      .get('/api/analytics/dashboard')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toBeDefined();
  });

  test('GET /api/overdue (admin) should return array', async () => {
    const res = await request(app)
      .get('/api/overdue')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /api/ai/recommendations (admin) should return recommendations', async () => {
    const res = await request(app)
      .get('/api/ai/recommendations')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /api/ai/recommendations (student) should exclude already requested items', async () => {
    const resAll = await request(app)
      .get('/api/ai/recommendations?limit=10')
      .set('Authorization', `Bearer ${adminToken}`);

    const resStudent = await request(app)
      .get('/api/ai/recommendations?limit=10')
      .set('Authorization', `Bearer ${studentToken}`);

    expect(resStudent.statusCode).toBe(200);
    expect(Array.isArray(resStudent.body)).toBe(true);

    // If student has requested items, ensure those ids are not present
    const studentRequestedIds = new Set((await request(app).get('/api/requests').set('Authorization', `Bearer ${studentToken}`)).body.map(r => r.equipmentId));
    const returnedIds = new Set(resStudent.body.map(r => r.equipment.id));

    for (const id of studentRequestedIds) {
      expect(returnedIds.has(id)).toBe(false);
    }
  });

});
