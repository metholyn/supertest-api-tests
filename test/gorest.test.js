const request = require('supertest');
const { expect } = require('chai');

const BASE_URL = 'https://gorest.co.in/public/v2';

describe('GoREST Public API (SuperTest)', function () {

  it('GET /users should return 200 and an array of users', async function () {
    const res = await request(BASE_URL)
      .get('/users')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(res.body).to.be.an('array').and.not.be.empty;
    const user = res.body[0];
    expect(user).to.have.all.keys('id', 'name', 'email', 'gender', 'status');
  });

  it('GET /users/:id should return specific user details', async function () {
    const listRes = await request(BASE_URL).get('/users').expect(200);
    const firstUser = listRes.body[0];

    const res = await request(BASE_URL)
      .get(`/users/${firstUser.id}`)
      .expect('Content-Type', /json/)
      .expect(200);

    expect(res.body.id).to.equal(firstUser.id);
    expect(res.body.email).to.equal(firstUser.email);
  });

  it('GET /posts should return 200 and list of posts', async function () {
    const res = await request(BASE_URL)
      .get('/posts')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(res.body).to.be.an('array').and.not.be.empty;
    expect(res.body[0]).to.include.keys('id', 'user_id', 'title', 'body');
  });

  it('GET /comments should return 200 and list of comments', async function () {
    const res = await request(BASE_URL)
      .get('/comments')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(res.body).to.be.an('array').and.not.be.empty;
    expect(res.body[0]).to.include.keys('id', 'post_id', 'name', 'email', 'body');
  });

  it('GET /users/:id should return 404 for non-existent user', async function () {
    const res = await request(BASE_URL)
      .get('/users/999999999')
      .expect(404);

    expect(res.body.message).to.equal('Resource not found');
  });

  it('POST /users without auth token should return 401', async function () {
    const res = await request(BASE_URL)
      .post('/users')
      .send({
        name: 'Mark Pereverzov',
        email: `mark.${Date.now()}@example.com`,
        gender: 'male',
        status: 'active'
      })
      .expect(401);

    expect(res.body.message).to.equal('Authentication failed');
  });
});
