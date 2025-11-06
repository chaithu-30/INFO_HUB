import { useState } from 'react';
import WeatherModule from './components/WeatherModule';
import CurrencyConverter from './components/CurrencyConverter';
import QuoteGenerator from './components/QuoteGenerator';
import './index.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('weather');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-purple-600 to-pink-500">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-secondary text-white py-12 shadow-2xl">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-2">InfoHub</h1>
          <p className="text-xl opacity-90">Your All-in-One Utility Dashboard</p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => setActiveTab('weather')}
            className={`tab-button ${activeTab === 'weather' ? 'active' : 'inactive'}`}
          >
            🌤️ Weather
          </button>
          <button
            onClick={() => setActiveTab('currency')}
            className={`tab-button ${activeTab === 'currency' ? 'active' : 'inactive'}`}
          >
            💱 Currency
          </button>
          <button
            onClick={() => setActiveTab('quotes')}
            className={`tab-button ${activeTab === 'quotes' ? 'active' : 'inactive'}`}
          >
            💡 Quotes
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 pb-12">
        <div className="animate-fadeIn">
          {activeTab === 'weather' && <WeatherModule />}
          {activeTab === 'currency' && <CurrencyConverter />}
          {activeTab === 'quotes' && <QuoteGenerator />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black bg-opacity-30 text-white text-center py-6 mt-12">
        <p>&copy; 2025 InfoHub. @Chaithanya</p>
      </footer>
    </div>
  );
}
