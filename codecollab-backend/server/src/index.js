// index.js - Express app entry point for CodeCollab IDE backend
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const fileRoutes = require('./routes/files');
const collabRoutes = require('./routes/collab');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }));
app.use(express.json({ limit: '5mb' })); // 5mb limit to comfortably fit file contents

// Health check - useful for confirming Render/Vercel deployment is live
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'CodeCollab IDE backend is running.' });
});

// Route groups
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/collab', collabRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// Global error handler (catches anything thrown/unhandled in controllers)
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`CodeCollab IDE backend running on port ${PORT}`);
});
