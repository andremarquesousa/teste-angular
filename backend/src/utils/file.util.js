const fs = require('fs-extra');
const path = require('path');

const filePath = path.join(__dirname, '../database/db.json');

async function readFile() {
  return fs.readJson(filePath);
}

async function writeFile(data) {
  await fs.writeJson(filePath, data);
}

module.exports = { readFile, writeFile };