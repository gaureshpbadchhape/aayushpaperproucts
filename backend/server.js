import express from 'express';
import cors from 'cors';
import db from './db.js'

const app = express();

app.use(
	cors({
		origin: 'http://localhost:5173',
		methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
		allowedHeaders: ['Content-Type', 'Authorization'],
	})
);

app.use(express.json());

app.get('/', (req, res) => {
	res.send('Hello World');
});

app.post('/contact', async (req, res) => {
  try {
    const { name, phone, email, address, message } = req.body;

    if (!name || !phone || !email || !address || !message) {
      return res.status(400).json({ error: 'All Fields are required.' });
    }
	

    // Insert into database
    const sql = `
      INSERT INTO ychvhyxk_aayush.contact (name, phone, email, address, message)
      VALUES (?, ?, ?, ?, ?)
    `;
    await db.query(sql, [name, phone, email, address, message]);

    res.status(200).json({ message: 'Form submitted and saved successfully!' });
  } catch (error) {
    console.error('Error saving contact form:', error.message);
    res.status(500).json({ error: 'Server error' });
  }
});
app.listen(3000);
