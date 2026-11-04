require('express-async-errors');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
require('dotenv').config();

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(helmet());
// CLIENT_URL can hold several origins separated by commas
const allowedOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((s) => s.trim().replace(/\/+$/, '')) // trim spaces and any trailing slash
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

// Routes
app.use('/api/auth',           require('./routes/auth'));
app.use('/api/categories',     require('./routes/categories'));
app.use('/api/subcategories',  require('./routes/subCategories'));
app.use('/api/projects',       require('./routes/projects'));
app.use('/api/experiences',    require('./routes/experiences'));
app.use('/api/certifications', require('./routes/certifications'));
app.use('/api/gallery',        require('./routes/gallery'));
app.use('/api/library',        require('./routes/library'));
app.use('/api/freelance',      require('./routes/freelance'));
app.use('/api/medium',         require('./routes/medium'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', timestamp: new Date() }));

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
