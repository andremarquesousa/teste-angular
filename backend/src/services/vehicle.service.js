const { v4: uuidv4 } = require('uuid');
const repo = require('../repositories/vehicle.repository');

const REQUIRED_FIELDS = ['placa', 'chassi', 'renavam', 'modelo', 'marca', 'ano'];

function buildError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function validateVehiclePayload(data, isUpdate = false) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw buildError(400, 'Payload invalido');
  }

  if (Object.prototype.hasOwnProperty.call(data, 'id')) {
    throw buildError(400, 'Campo id nao pode ser enviado');
  }

  const missingFields = REQUIRED_FIELDS.filter(field => !isUpdate && !Object.prototype.hasOwnProperty.call(data, field));
  if (missingFields.length > 0) {
    throw buildError(400, `Campos obrigatorios ausentes: ${missingFields.join(', ')}`);
  }

  for (const field of REQUIRED_FIELDS) {
    if (!Object.prototype.hasOwnProperty.call(data, field)) continue;

    const value = data[field];
    if (field === 'ano') {
      if (!Number.isInteger(value) || value < 1886) {
        throw buildError(400, 'Campo ano deve ser um numero inteiro valido');
      }
      continue;
    }

    if (typeof value !== 'string' || value.trim() === '') {
      throw buildError(400, `Campo ${field} deve ser uma string nao vazia`);
    }
  }
}

async function create(data) {
  validateVehiclePayload(data);
  const vehicles = await repo.getAll();

  const newVehicle = {
    id: uuidv4(),
    placa: data.placa.trim(),
    chassi: data.chassi.trim(),
    renavam: data.renavam.trim(),
    modelo: data.modelo.trim(),
    marca: data.marca.trim(),
    ano: data.ano
  };

  vehicles.push(newVehicle);
  await repo.saveAll(vehicles);

  return newVehicle;
}

async function findAll() {
  return await repo.getAll();
}

async function findById(id) {
  const vehicles = await repo.getAll();
  return vehicles.find(v => v.id === id);
}

async function update(id, data) {
  validateVehiclePayload(data, true);
  const vehicles = await repo.getAll();
  const index = vehicles.findIndex(v => v.id === id);

  if (index === -1) return null;

  const sanitizedData = { ...data };
  for (const key of ['placa', 'chassi', 'renavam', 'modelo', 'marca']) {
    if (typeof sanitizedData[key] === 'string') {
      sanitizedData[key] = sanitizedData[key].trim();
    }
  }

  vehicles[index] = { ...vehicles[index], ...sanitizedData };
  await repo.saveAll(vehicles);

  return vehicles[index];
}

async function remove(id) {
  const vehicles = await repo.getAll();
  const exists = vehicles.some(v => v.id === id);
  if (!exists) return false;

  const filtered = vehicles.filter(v => v.id !== id);
  await repo.saveAll(filtered);
  return true;
}

module.exports = { create, findAll, findById, update, remove };