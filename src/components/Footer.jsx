
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import { SiFacebook, SiInstagram, SiTiktok } from 'react-icons/si';

import { useLanguage } from './LanguageContext';
import './Footer.css';

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer" id="contact">

      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            AURELLE<span>.</span>
          </a>

          <span className="footer-brand-subtitle">
            BEAUTY & WELLNESS
          </span>

          <p>{t('footerDescription')}</p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              <SiInstagram size={18} />
            </a>

            <a href="#" aria-label="Facebook">
              <SiFacebook size={18} />
            </a>

            <a href="#" aria-label="TikTok">
              <SiTiktok size={18} />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className="footer-column">
          <h3>{t('footerExplore')}</h3>

          <a href="#home">{t('footerHome')}</a>
          <a href="#about">{t('footerAbout')}</a>
          <a href="#services">{t('footerServices')}</a>
          <a href="#gallery">{t('footerGallery')}</a>
          <a href="#testimonials">{t('testimonialsTitleAccent')}</a>
          <a href="#booking">{t('footerContact')}</a>
        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">
          <h3>{t('footerContact')}</h3>

          <p>
            <MapPin size={16} />
            <span>
              {t('footerAddress')}<br />
              {t('footerAddressValue')}
            </span>
          </p>

          <p>
            <Phone size={16} />
            <span>+216 XX XXX XXX</span>
          </p>

          <p>
            <Mail size={16} />
            <span>hello@aurelle.com</span>
          </p>
        </div>

        {/* Opening hours */}
        <div className="footer-column">
          <h3>{t('footerHours')}</h3>

          <div className="footer-hours">
            <span>{t('footerWeekdays')}</span>
            <span>{t('footerWeekdayHours')}</span>
          </div>

          <div className="footer-hours">
            <span>{t('footerSunday')}</span>
            <span>{t('footerClosed')}</span>
          </div>

          <div className="footer-follow">
            {t('footerFollow')}
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} AURELLE. {t('footerRights')}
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
