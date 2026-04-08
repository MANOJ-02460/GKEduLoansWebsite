import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Loans from './pages/Loans';
import Eligibility from './pages/Eligibility';
import Process from './pages/Process';
import About from './pages/About';
import Contact from './pages/Contact';
import Calculator from './pages/Calculator';
import './App.css';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="loans" element={<Loans />} />
          <Route path="eligibility" element={<Eligibility />} />
          <Route path="process" element={<Process />} />
          <Route path="calculator" element={<Calculator />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App
