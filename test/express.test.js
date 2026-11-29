const request = require('supertest');
const { expect } = require('chai');
const app = require('../src/app');

describe('Express API CRUD (SuperTest)', function () {
  let createdId;

  it('GET /api/items should return initial items list', async function () {
    const res = await request(app)
      .get('/api/items')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(res.body).to.be.an('array');
    expect(res.body.length).to.be.at.least(2);
  });

  it('POST /api/items should create a new item and return 201', async function () {
    const res = await request(app)
      .post('/api/items')
      .send({ name: 'Lab 6 Item', status: 'active' })
      .expect('Content-Type', /json/)
      .expect(201);

    expect(res.body.name).to.equal('Lab 6 Item');
    expect(res.body.id).to.be.a('number');
    createdId = res.body.id;
  });

  it('POST /api/items without name should return 400', async function () {
    const res = await request(app)
      .post('/api/items')
      .send({ status: 'active' })
      .expect(400);

    expect(res.body.message).to.equal('Name is required');
  });

  it('PUT /api/items/:id should update existing item', async function () {
    const res = await request(app)
      .put(`/api/items/${createdId}`)
      .send({ status: 'completed' })
      .expect(200);

    expect(res.body.status).to.equal('completed');
  });

  it('DELETE /api/items/:id should remove item and return 204', async function () {
    await request(app)
      .delete(`/api/items/${createdId}`)
      .expect(204);

    await request(app)
      .get(`/api/items/${createdId}`)
      .expect(404);
  });
});
