const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const bcrypt = require('bcrypt');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files (index.html)

// Database connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// Test database connection
pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Error connecting to database:', err.stack);
  } else {
    console.log('✅ Successfully connected to Neon Database');
    release();
  }
});

// Initialize database table
async function initDatabase() {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(50) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  try {
    await pool.query(createTableQuery);
    console.log('✅ Users table ready');
    
    // Check if default user exists, if not create it
    const checkUser = await pool.query('SELECT * FROM users WHERE username = $1', ['login123']);
    
    if (checkUser.rows.length === 0) {
      // Hash the password
      const hashedPassword = await bcrypt.hash('123456', 10);
      
      // Insert default user
      await pool.query(
        'INSERT INTO users (username, password) VALUES ($1, $2)',
        ['login123', hashedPassword]
      );
      console.log('✅ Default user created (username: login123, password: 123456)');
    }
  } catch (err) {
    console.error('❌ Error initializing database:', err);
  }
}

// Initialize database on startup
initDatabase();

// API Routes

// Login endpoint
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Username dan password harus diisi' 
    });
  }

  try {
    // Query user from database
    const result = await pool.query(
      'SELECT * FROM users WHERE username = $1',
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ 
        success: false, 
        message: 'Username atau password salah' 
      });
    }

    const user = result.rows[0];

    // Compare password
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({ 
        success: false, 
        message: 'Username atau password salah' 
      });
    }

    // Login successful
    res.json({ 
      success: true, 
      message: 'Login berhasil',
      user: {
        id: user.id,
        username: user.username
      }
    });

  } catch (err) {
    console.error('Error during login:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Terjadi kesalahan server' 
    });
  }
});

// Register endpoint (optional)
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Username dan password harus diisi' 
    });
  }

  if (password.length < 6) {
    return res.status(400).json({ 
      success: false, 
      message: 'Password minimal 6 karakter' 
    });
  }

  try {
    // Check if user already exists
    const checkUser = await pool.query(
      'SELECT * FROM users WHERE username = $1',
      [username]
    );

    if (checkUser.rows.length > 0) {
      return res.status(409).json({ 
        success: false, 
        message: 'Username sudah digunakan' 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const result = await pool.query(
      'INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username',
      [username, hashedPassword]
    );

    res.status(201).json({ 
      success: true, 
      message: 'Registrasi berhasil',
      user: result.rows[0]
    });

  } catch (err) {
    console.error('Error during registration:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Terjadi kesalahan server' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Server is running',
    database: 'connected'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Login endpoint: http://localhost:${PORT}/api/login`);
  console.log(`📝 Register endpoint: http://localhost:${PORT}/api/register`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  pool.end(() => {
    console.log('Database pool has ended');
  });
});
