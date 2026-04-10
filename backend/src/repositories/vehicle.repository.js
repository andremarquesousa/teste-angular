const { readFile, writeFile } = require('../utils/file.util');

async function getAll() {
  return await readFile();
}

async function saveAll(data) {
  await writeFile(data);
}

module.exports = { getAll, saveAll };