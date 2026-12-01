
import { useEffect } from 'react';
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
import AdminLogin from './admin/AdminLogin';

import { LanguageProvider } from './components/LanguageContext';
import { supabase } from './lib/supabase';

import './App.css';

// Dynamically update the browser tab title
function DynamicPageTitle() {
  useEffect(() => {
    const updateTitle = async () => {
      const { data, error } = await supabase
        .from('salon_settings')
        .select('salon_name')
        .eq('id', 1)
        .single();

      if (error) {
        console.error('Website title loading error:', error);
        return;
      }

      if (data?.salon_name) {
        document.title = `${data.salon_name} | Beauty & Wellness`;
      }
    };

    if (supabase) {
      updateTitle();
    }
  }, []);

  return null;
}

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

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <DynamicPageTitle />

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
