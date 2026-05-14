const express = require('express');
const cors = require('cors');
const db = require('./database');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.send('OK');
});

app.post('/api/surveys', (req, res) => {
  const { gender, age_group, marital_status, satisfaction } = req.body;
  if (!gender || !age_group || !marital_status || !satisfaction) {
    return res.status(400).json({ error: 'All fields (gender, age_group, marital_status, satisfaction) are required.' });
  }
  const sql = `INSERT INTO surveys (gender, age_group, marital_status, satisfaction) VALUES (?, ?, ?, ?)`;
  db.run(sql, [gender, age_group, marital_status, satisfaction], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ id: this.lastID });
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
