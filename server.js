const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Configure multer for file uploads
const upload = multer({ storage: multer.memoryStorage() });

// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const brokerGatewayRoutes = require('./routes/brokerGatewayRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

// Root path handler
app.get('/', (req, res) => {
  res.json({
    message: `Node.js server is running on port ${PORT}`,
    status: 'running',
    port: PORT
  });
});

// API Routes
app.use('/api/users', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/broker-gateway', brokerGatewayRoutes);
app.use('/api/analytics', analyticsRoutes);

// Also support routes without /api prefix for backward compatibility
app.use('/users', authRoutes);
app.use('/users', userRoutes);
app.use('/broker-gateway', brokerGatewayRoutes);
app.use('/analytics', analyticsRoutes);

// Handle all other routes - return 404 (frontend should be served separately)
app.all('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'This is an API-only server. Frontend should be served separately.',
    path: req.path
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 API Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints:`);
  console.log(`   - /api/users/* (auth, clients, traders)`);
  console.log(`   - /api/broker-gateway/* (orders, quotes, broker books)`);
  console.log(`   - /api/analytics/* (table schemas)`);
  console.log(`⚠️  This server only handles API requests. Frontend should be served separately.`);
});

module.exports = app;

