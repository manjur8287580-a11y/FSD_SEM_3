require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'Student Records REST API is running' }));
app.use('/students', studentRoutes);

const PORT = process.env.PORT || 5005;

connectDB()
  .then(() => app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`)))
  .catch(error => {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  });
