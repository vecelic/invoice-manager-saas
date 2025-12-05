// server/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import Models
const Invoice = require('./models/invoice.js');

// Configuration
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- API Routes ---

// GET: Retrieve all invoices sorted by date
app.get('/api/invoices', async (req, res) => {
    try {
        const invoices = await Invoice.find().sort({ date: -1 });
        res.json(invoices);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Create a new invoice
app.post('/api/invoices', async (req, res) => {
    const { clientName, clientEmail, amount, status } = req.body;

    try {
        const newInvoice = new Invoice({
            clientName,
            clientEmail,
            amount,
            status
        });
        const savedInvoice = await newInvoice.save();
        res.status(201).json(savedInvoice);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE: Remove an invoice by ID
app.delete('/api/invoices/:id', async (req, res) => {
    try {
        const invoice = await Invoice.findByIdAndDelete(req.params.id);
        if (!invoice) throw new Error('Invoice not found');
        
        res.json({ success: true, id: req.params.id });
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});