import { useState } from 'react';
import api from '../api';

export default function WeatherModule() {
  const [city, setCity] = useState('Visakhapatnam');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchWeather() {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }
    setLoading(true);
    setError('');
    setData(null);
    try {
      const response = await api.get('/weather', { params: { city } });
      setData(response.data);
    } catch (err) {
      setError(err.message || 'Error fetching weather. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') fetchWeather();
  };

  return (
    <div className="card">
      <h2 className="text-3xl font-bold text-purple-600 mb-6">🌤️ Weather Information</h2>

      <div className="flex gap-4 mb-8">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter city name (e.g., Visakhapatnam, Mumbai)"
          disabled={loading}
          className="input-field flex-1"
        />
        <button
          onClick={fetchWeather}
          disabled={loading}
          className={`btn-primary ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {loading ? '⏳ Loading...' : 'Get Weather'}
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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      )}

      {data && !loading && (
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800">{data.city}</h3>
            <p className="text-gray-600 capitalize">{data.condition}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 shadow">
              <p className="text-gray-600 text-sm font-semibold">Temperature</p>
              <p className="text-3xl font-bold text-purple-600">{data.temp}°C</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <p className="text-gray-600 text-sm font-semibold">Feels Like</p>
              <p className="text-3xl font-bold text-blue-500">{data.feels_like}°C</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <p className="text-gray-600 text-sm font-semibold">Humidity</p>
              <p className="text-3xl font-bold text-blue-400">{data.humidity}%</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <p className="text-gray-600 text-sm font-semibold">Wind Speed</p>
              <p className="text-3xl font-bold text-cyan-500">{data.windSpeed} m/s</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow col-span-2 md:col-span-4">
              <p className="text-gray-600 text-sm font-semibold">Pressure</p>
              <p className="text-2xl font-bold text-indigo-600">{data.pressure} hPa</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
