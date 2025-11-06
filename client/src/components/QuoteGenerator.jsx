import { useState } from 'react';
import api from '../api';

export default function QuoteGenerator() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchQuote() {
    setLoading(true);
    setError('');
    setData(null);
    try {
      const response = await api.get('/quote');
      setData(response.data);
    } catch (err) {
      setError(err.message || 'Error fetching quote.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2 className="text-3xl font-bold text-primary mb-6">💡 Motivational Quote</h2>

      <button
        onClick={fetchQuote}
        disabled={loading}
        className={`btn-primary w-full ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {loading ? '⏳ Loading Quote...' : '✨ Get New Quote'}
      </button>

      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mt-6 rounded">
          <p className="font-bold">⚠️ Error</p>
          <p>{error}</p>
        </div>
      )}

      {loading && (
        <div className="flex justify-center items-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      )}

      {data && !loading && (
        <div className="bg-gradient-to-br from-yellow-50 to-orange-100 rounded-xl p-8 mt-8 text-center">
          <div className="text-5xl mb-6">✨</div>
          <blockquote className="mb-6">
            <p className="text-2xl italic text-gray-800 mb-4">
              "{data.text}"
            </p>
            <footer className="text-lg font-semibold text-primary">
              — {data.author}
            </footer>
          </blockquote>
          <button
            onClick={fetchQuote}
            className="btn-secondary mt-6"
          >
            Get Another Quote
          </button>
        </div>
      )}
    </div>
  );
}
