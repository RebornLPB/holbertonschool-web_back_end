const { count } = require('console');
const fs = require('fs');

function countStuddents(path) {
  let data;

  try {
    data = fs.readFileSync(path, 'utf8');
  } catch (err) {
    throw new Error('Cannot load the database');
  }

  const lines = data.trim().split('\n').filter((line) => line.trim() !== '');
  const students = lines.slice(1);

  console.log('Number of students: ${students.length}');

  const fields = {};

  students.forEach((student) => {
    const parts = student.split(',');
    const firstname = parts[0].trim();
    const field = parts[3].trim();

    if (!fields[field]) {
      fields[field] = [];
    }
    fields[field].push(firstname);
  })

  Object.keys(fields).forEach((field) => {
    const list = fields[field].join(', ');
    console.log(`Number of students in ${field}: ${fields[field].length}. List: ${list}`);
  });
}

module.exports = countStuddents;
