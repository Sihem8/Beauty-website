
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Footer from './components/Footer';
import AdminDashboard from './admin/AdminDashboard';
import { LanguageProvider } from './components/LanguageContext';

import AdminLogin from './admin/AdminLogin';

import './App.css';

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <Booking />
      <Footer />
    </>
  );
}

function DashboardPlaceholder() {
  return (
    <div style={{ padding: '80px 20px', textAlign: 'center' }}>
      <h1>AURELLE Admin Dashboard</h1>
      <p>Your dashboard will be ready in the next step.</p>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/admin" element={<AdminLogin />} />

          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
