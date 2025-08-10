require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const ticketsRouter = require('./routes/tickets');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ticketflow';

connectDB(MONGO_URI);

app.use('/api/tickets', ticketsRouter);

app.get('/', (req, res) => res.send('TicketFlow backend running'));

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
