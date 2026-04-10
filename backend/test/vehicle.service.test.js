const { expect } = require('chai');
const service = require('../src/services/vehicle.service');
const repo = require('../src/repositories/vehicle.repository');

const baseVehicle = {
  placa: 'ABC1234',
  chassi: '9BWZZZ377VT004251',
  renavam: '12345678901',
  modelo: 'Civic',
  marca: 'Honda',
  ano: 2020
};

describe('Vehicle Service Unit', () => {
  let vehicles;
  let originalGetAll;
  let originalSaveAll;

  beforeEach(() => {
    vehicles = [];
    originalGetAll = repo.getAll;
    originalSaveAll = repo.saveAll;

    repo.getAll = async () => vehicles;
    repo.saveAll = async data => {
      vehicles = data;
    };
  });

  afterEach(() => {
    repo.getAll = originalGetAll;
    repo.saveAll = originalSaveAll;
  });

  it('create should add a vehicle', async () => {
    const created = await service.create(baseVehicle);

    expect(created.id).to.be.a('string');
    expect(created.modelo).to.equal('Civic');
    expect(vehicles).to.have.length(1);
  });

  it('read should return all vehicles', async () => {
    vehicles = [{ id: '1', ...baseVehicle }];

    const all = await service.findAll();

    expect(all).to.have.length(1);
    expect(all[0].id).to.equal('1');
  });

  it('update should change existing vehicle', async () => {
    vehicles = [{ id: '1', ...baseVehicle }];

    const updated = await service.update('1', { modelo: 'Corolla' });

    expect(updated).to.not.equal(null);
    expect(updated.modelo).to.equal('Corolla');
  });

  it('delete should remove existing vehicle', async () => {
    vehicles = [{ id: '1', ...baseVehicle }];

    const removed = await service.remove('1');

    expect(removed).to.equal(true);
    expect(vehicles).to.have.length(0);
  });

  it('create should reject missing required field', async () => {
    try {
      await service.create({ ...baseVehicle, placa: '' });
      throw new Error('expected validation error');
    } catch (error) {
      expect(error.status).to.equal(400);
      expect(error.message).to.match(/placa/);
    }
  });
});
