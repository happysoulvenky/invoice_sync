// server.js

const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

// Database connection details
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // <--- Change this
  password: '1234', // <--- Change this
  database: 'invoice_sync'
});

// Connect to the database
db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Connected to MySQL database as id ' + db.threadId);
});

app.use(express.json());

// API endpoint to get all clients
app.get('/api/clients', (req, res) => {
  const sql = 'SELECT * FROM clients';
  db.query(sql, (err, results) => {
    if (err) {
      res.status(500).send('Error retrieving clients');
      return;
    }
    res.json(results);
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Node.js backend listening at http://localhost:${port}`);
});