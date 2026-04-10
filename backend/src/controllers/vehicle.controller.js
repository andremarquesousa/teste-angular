const service = require('../services/vehicle.service');

exports.create = async (req, res) => {
  try {
    const vehicle = await service.create(req.body);
    res.status(201).json(vehicle);
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message || 'Erro interno' });
  }
};

exports.getAll = async (req, res) => {
  try {
    const vehicles = await service.findAll();
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: 'Erro interno' });
  }
};

exports.getById = async (req, res) => {
  try {
    const vehicle = await service.findById(req.params.id);

    if (!vehicle) return res.status(404).json({ message: 'Veiculo nao encontrado' });

    res.json(vehicle);
  } catch (error) {
    res.status(500).json({ message: 'Erro interno' });
  }
};

exports.update = async (req, res) => {
  try {
    const updated = await service.update(req.params.id, req.body);

    if (!updated) return res.status(404).json({ message: 'Veiculo nao encontrado' });

    res.json(updated);
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message || 'Erro interno' });
  }
};

exports.remove = async (req, res) => {
  try {
    const removed = await service.remove(req.params.id);
    if (!removed) return res.status(404).json({ message: 'Veiculo nao encontrado' });

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Erro interno' });
  }
};