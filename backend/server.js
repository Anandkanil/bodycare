const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Route files
const auth = require('./routes/auth');
const admin = require('./routes/admin');
const member = require('./routes/member');
const payment = require('./routes/payment');
const ticket = require('./routes/ticket');
const announcement = require('./routes/announcement');
const notification = require('./routes/notification');
const errorHandler = require('./middleware/error');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Mount routers
app.use('/api/auth', auth);
app.use('/api/admin', admin);
app.use('/api/member', member);
app.use('/api/payment', payment);
app.use('/api/tickets', ticket);
app.use('/api/announcements', announcement);
app.use('/api/notifications', notification);

app.use(errorHandler);

// Default route
app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
