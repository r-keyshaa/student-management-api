const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  { id: 1, name: 'Amalie', class: 'XI RPL 1' },
  { id: 2, name: 'Keysha', class: 'XI RPL 2' }
];
let nextId = 3;

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Student Management API berjalan normal!',
    endpoints: '/api/students'
  });
});

app.get('/api/students', (req, res) => {
  res.status(200).json({
    message: 'Berhasil mengambil data siswa',
    data: students
  });
});

app.get('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: 'Data siswa tidak ditemukan' });
  }
  res.status(200).json({ data: student });
});

app.post('/api/students', (req, res) => {
  const { name, class: studentClass } = req.body;

  if (!name || !studentClass) {
    return res.status(400).json({ message: 'Nama dan kelas wajib diisi!' });
  }

  const newStudent = {
    id: nextId++,
    name: name.trim(),
    class: studentClass.trim()
  };
  students.push(newStudent);

  res.status(201).json({
    message: 'Siswa berhasil ditambahkan',
    data: newStudent
  });
});

app.put('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: 'Data siswa tidak ditemukan' });
  }

  const { name, class: studentClass } = req.body;
  if (!name || !studentClass) {
    return res.status(400).json({ message: 'Nama dan kelas wajib diisi!' });
  }

  student.name = name.trim();
  student.class = studentClass.trim();

  res.status(200).json({
    message: 'Data siswa berhasil diperbarui',
    data: student
  });
});

app.delete('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Data siswa tidak ditemukan' });
  }

  const deleted = students.splice(index, 1);
  res.status(200).json({
    message: 'Data siswa berhasil dihapus',
    data: deleted[0]
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});