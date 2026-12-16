const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.error('DB Connection Error:', err));

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'AI Job Portal API is running' });
});

// Mount Routes (we will add these in Phase 2)
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/jobs', require('./routes/jobRoutes'));
// app.use('/api/ai', require('./routes/aiRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));