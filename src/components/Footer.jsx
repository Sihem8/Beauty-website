
import { useEffect, useState } from 'react';

import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

import { SiFacebook, SiInstagram } from 'react-icons/si';

import { useLanguage } from './LanguageContext';
import { supabase } from '../lib/supabase';
import './Footer.css';

const defaultSettings = {
  salon_name: 'AURELLE',
  description: '',
  phone: '',
  whatsapp: '',
  email: '',
  address: '',
  instagram: '',
  facebook: '',
  opening_time: '09:00',
  closing_time: '19:00',
  closed_day: 'Sunday'
};

function Footer() {
  const { t, language } = useLanguage();

  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    const fetchSettings = async () => {
      const { data, error } = await supabase
        .from('salon_settings')
        .select('*')
        .eq('id', 1)
        .single();

      if (error) {
        console.error('Footer settings error:', error);
        return;
      }

      if (data) {
        setSettings({
          ...defaultSettings,
          ...data
        });
      }
    };

    fetchSettings();
  }, []);

  // Update browser tab title
  useEffect(() => {
    document.title = `${settings.salon_name} | Beauty & Wellness`;
  }, [settings.salon_name]);

  // Format the closed day according to the selected language
  const getLocalizedDay = (day) => {
    const days = {
      Sunday: 0,
      Monday: 1,
      Tuesday: 2,
      Wednesday: 3,
      Thursday: 4,
      Friday: 5,
      Saturday: 6
    };

    const date = new Date(2024, 0, 7 + (days[day] ?? 0));

    return new Intl.DateTimeFormat(
      language === 'fr' ? 'fr-FR' : 'en-US',
      { weekday: 'long' }
    ).format(date);
  };

  const salonName = settings.salon_name || 'AURELLE';

  return (
    <footer className="footer" id="contact">

      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            {salonName}<span>.</span>
          </a>

          <span className="footer-brand-subtitle">
            BEAUTY & WELLNESS
          </span>

          <p>
            {settings.description || t('footerDescription')}
          </p>

          <div className="footer-socials">

            {settings.instagram && (
              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <SiInstagram size={18} />
              </a>
            )}

            {settings.facebook && (
              <a
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <SiFacebook size={18} />
              </a>
            )}

          </div>
        </div>

        {/* Navigation */}
        <div className="footer-column">
          <h3>{t('footerExplore')}</h3>

          <a href="#home">{t('footerHome')}</a>
          <a href="#about">{t('footerAbout')}</a>
          <a href="#services">{t('footerServices')}</a>
          <a href="#gallery">{t('footerGallery')}</a>
          <a href="#testimonials">
            {t('testimonialsTitleAccent')}
          </a>
          <a href="#booking">{t('footerContact')}</a>
        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">
          <h3>{t('footerContact')}</h3>

          {settings.address && (
            <p>
              <MapPin size={16} />
              <span>{settings.address}</span>
            </p>
          )}

          {settings.phone && (
            <p>
              <Phone size={16} />
              <a href={`tel:${settings.phone}`}>
                {settings.phone}
              </a>
            </p>
          )}

          {settings.whatsapp && (
            <p>
              <Phone size={16} />
              <a
                href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </p>
          )}

          {settings.email && (
            <p>
              <Mail size={16} />
              <a href={`mailto:${settings.email}`}>
                {settings.email}
              </a>
            </p>
          )}
        </div>

        {/* Opening hours */}
        <div className="footer-column">
          <h3>{t('footerHours')}</h3>

          <div className="footer-hours">
            <span>
              {language === 'fr' ? 'Ouvert' : 'Open'}
            </span>

            <span>
              {settings.opening_time} – {settings.closing_time}
            </span>
          </div>

          <div className="footer-hours">
            <span>
              {language === 'fr' ? 'Fermé' : 'Closed'}
            </span>

            <span>
              {getLocalizedDay(settings.closed_day)}
            </span>
          </div>

          <div className="footer-follow">
            {t('footerFollow')}
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} {salonName}. {t('footerRights')}
        </p>

        <a href="#home" className="footer-back-top">
          BACK TO TOP <ArrowUpRight size={15} />
        </a>

        <span>{t('footerMade')}</span>
      </div>

    </footer>
  );
}

export default Footer;
