import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const upload = multer({ dest: 'uploads/' });

app.use(express.static(path.join(__dirname, 'public')));

app.post('/upload', upload.single('photo'), (req, res) => {
  // file available at req.file; add validation/rename as you like
  res.send('ok');
});

app.listen(3000, () => console.log('Local portal running on http://localhost:3000'));
