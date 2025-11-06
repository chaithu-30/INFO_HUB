import { useState } from 'react';
import api from '../api';

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(100);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchCurrency() {
    if (!amount || amount <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    setLoading(true);
    setError('');
    setData(null);
    try {
      const response = await api.get('/currency', { params: { amount } });
      setData(response.data);
    } catch (err) {
      setError(err.message || 'Error fetching currency rates.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2 className="text-3xl font-bold text-primary mb-6">💱 Currency Converter</h2>

      <div className="flex gap-4 mb-8">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount in INR"
          disabled={loading}
          className="input-field flex-1"
        />
        <button
          onClick={fetchCurrency}
          disabled={loading}
          className={`btn-primary ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {loading ? '⏳ Converting...' : 'Convert'}
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
          <p className="font-bold">⚠️ Error</p>
          <p>{error}</p>
        </div>
      )}

      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      )}

      {data && !loading && (
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8">
          <p className="text-gray-700 text-lg mb-6">
            <span className="font-bold text-2xl text-primary">₹{data.amount}</span> INR converts to:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition">
              <p className="text-gray-600 font-semibold mb-2">USD (US Dollar)</p>
              <p className="text-4xl font-bold text-green-600">${data.usd}</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition">
              <p className="text-gray-600 font-semibold mb-2">EUR (Euro)</p>
              <p className="text-4xl font-bold text-blue-600">€{data.eur}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
