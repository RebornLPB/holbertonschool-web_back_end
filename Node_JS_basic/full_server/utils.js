import fs from 'fs';

const readDatabase = (filePath) => new Promise((resolve, reject) => {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      reject(new Error('Cannot load the database'));
      return;
    }

    const lines = data.trim().split('\n').slice(1).filter(Boolean);
    const fields = {};

    for (const line of lines) {
      const [firstname, , , field] = line.split(',');
      fields[field] = [...(fields[field] || []), firstname];
    }

    resolve(fields);
  });
});

export default readDatabase;
