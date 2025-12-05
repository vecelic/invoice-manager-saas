// client/src/App.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

// API Base URL (Backend)
const API_URL = 'http://localhost:5000/api/invoices';

function App() {
  const [invoices, setInvoices] = useState([]);
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    amount: '',
    status: 'pending'
  });

  // Fetch invoices on load
  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const response = await axios.get(API_URL);
      setInvoices(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.clientName || !formData.amount) return;

    try {
      await axios.post(API_URL, formData);
      setFormData({ clientName: '', clientEmail: '', amount: '', status: 'pending' });
      fetchInvoices(); // Refresh list
    } catch (error) {
      console.error('Error creating invoice:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchInvoices(); // Refresh list
    } catch (error) {
      console.error('Error deleting invoice:', error);
    }
  };

  return (
    <div className="container">
      <h1>💼 Invoice Manager</h1>

      {/* Form Section */}
      <div className="card">
        <h3>Create New Invoice</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              type="text" 
              name="clientName" 
              placeholder="Client Name" 
              value={formData.clientName} 
              onChange={handleChange} 
            />
            <input 
              type="email" 
              name="clientEmail" 
              placeholder="Client Email" 
              value={formData.clientEmail} 
              onChange={handleChange} 
            />
          </div>
          <div className="form-group">
            <input 
              type="number" 
              name="amount" 
              placeholder="Amount ($)" 
              value={formData.amount} 
              onChange={handleChange} 
            />
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
          <button type="submit">Add Invoice</button>
        </form>
      </div>

      {/* List Section */}
      <div className="card">
        <h3>Recent Invoices</h3>
        {invoices.length === 0 ? (
          <p>No invoices found.</p>
        ) : (
          <ul className="invoice-list">
            {invoices.map((invoice) => (
              <li key={invoice._id} className="invoice-item">
                <div>
                  <strong>{invoice.clientName}</strong> <br />
                  <small>{invoice.clientEmail}</small>
                </div>
                <div>
                  <span className={`status ${invoice.status}`}>{invoice.status}</span>
                </div>
                <div style={{ fontWeight: 'bold' }}>
                  ${invoice.amount}
                </div>
                <button 
                  className="delete-btn" 
                  onClick={() => handleDelete(invoice._id)}
                >
                  X
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;