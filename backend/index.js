const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

app.get('/api/projects', (req, res) => {
  const file = path.join(__dirname, 'data', 'projects.json');
  fs.readFile(file, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Could not read projects data' });
    try {
      const projects = JSON.parse(data);
      res.json(projects);
    } catch (e) {
      res.status(500).json({ error: 'Invalid projects data' });
    }
  });
});

app.get('/api/profile', (req, res) => {
  const file = path.join(__dirname, 'data', 'profile.json')
  if (!fs.existsSync(file)) return res.status(404).json({ error: 'Profile not found. Add data/profile.json or upload profile.pdf and run parse.' })
  try{
    const json = JSON.parse(fs.readFileSync(file, 'utf8'))
    res.json(json)
  }catch(e){
    res.status(500).json({ error: 'Invalid profile data' })
  }
})

app.get('/api/resume', (req, res) => {
  const pdfFile = path.join(__dirname, 'data', 'profile.pdf')
  if (!fs.existsSync(pdfFile)) return res.status(404).json({ error: 'Resume PDF not found' })
  res.sendFile(pdfFile)
})

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log('Contact request received:', { name, email, message });
  // In real app: store to DB or send email. Here we just acknowledge.
  res.json({ status: 'ok', message: 'Thanks — I received your message!' });
});

// Bind explicitly to IPv4 localhost to avoid external exposure and
// ensure consistent loopback connectivity on Windows.
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Portfolio backend listening on http://127.0.0.1:${PORT}`);
});
