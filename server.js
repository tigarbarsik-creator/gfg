xhr.open('POST', 'http://localhost:3000/upload');
// или
fetch('http://localhost:3000/files');
const express = require('express');
const multer = require('multer');
const app = express();

const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.single('file'), (req, res) => {
  res.status(200).send('Файл загружен');
});

app.get('/files', (req, res) => {
  // Возвращаем список файлов в uploads/
  res.json(['file1.txt', 'file2.pdf']);
});

app.listen(3000);
