const request = require('supertest');
const app = require('../src/app');
const { expect } = require('chai');
const path = require('path');
const fs = require('fs-extra');

const dbPath = path.join(__dirname, '../src/database/db.json');
const baseVehicle = {
  placa: 'ABC1234',
  chassi: '9BWZZZ377VT004251',
  renavam: '12345678901',
  modelo: 'Civic',
  marca: 'Honda',
  ano: 2020
};

describe('Vehicle API', () => {
  let id;

  beforeEach(async () => {
    await fs.writeJson(dbPath, []);
  });

  it('CREATE', async () => {
    const res = await request(app).post('/veiculos').send(baseVehicle);

    expect(res.status).to.equal(201);
    expect(res.body).to.include(baseVehicle);
    expect(res.body.id).to.be.a('string');
    id = res.body.id;
  });

  it('READ', async () => {
    await request(app).post('/veiculos').send(baseVehicle);
    const res = await request(app).get('/veiculos');

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array').with.length(1);
    expect(res.body[0].placa).to.equal(baseVehicle.placa);
  });

  it('UPDATE', async () => {
    const createRes = await request(app).post('/veiculos').send(baseVehicle);
    id = createRes.body.id;

    const res = await request(app)
      .put(`/veiculos/${id}`)
      .send({ modelo: 'Corolla' });

    expect(res.status).to.equal(200);
    expect(res.body.modelo).to.equal('Corolla');
  });

  it('DELETE', async () => {
    const createRes = await request(app).post('/veiculos').send(baseVehicle);
    id = createRes.body.id;

    const deleteRes = await request(app).delete(`/veiculos/${id}`);
    expect(deleteRes.status).to.equal(204);

    const getRes = await request(app).get(`/veiculos/${id}`);
    expect(getRes.status).to.equal(404);
  });

  it('CREATE should reject invalid payload', async () => {
    const res = await request(app).post('/veiculos').send({ modelo: 'Carro' });

    expect(res.status).to.equal(400);
    expect(res.body.message).to.match(/Campos obrigatorios ausentes/);
  });
});