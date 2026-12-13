import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import MorePage from './pages/MorePage';
import Loading from './components/layout/Loading';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background-primary text-text-primary font-sans">
      <AnimatePresence mode="wait">
        {loading ? (
          <Loading key="loading" />
        ) : (
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/more/*" element={<MorePage />} />
          </Routes>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;