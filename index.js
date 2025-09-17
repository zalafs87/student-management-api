const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let students = [];
let nextId = 1;

// POST: Add a student
app.post('/students', (req, res) => {
  const { name, age, course, year, status } = req.body;

  if (!name || !age || !course || !year) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }

  if (isNaN(age)) {
    return res.status(400).json({ error: 'Age must be a number.' });
  }

  const student = {
    id: nextId++,
    name,
    age: Number(age),
    course,
    year,
    status: status || 'active',
  };

  students.push(student);
  res.status(201).json(student);
});

// GET: Retrieve all students
app.get('/students', (req, res) => {
  res.json(students);
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
