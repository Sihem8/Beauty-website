
import beauty from '../assets/images/beauty.jpeg';
import { ArrowRight } from 'lucide-react';
import './Hero.css';
import { useLanguage } from './LanguageContext';
function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero" id="home">
      <div className="hero-image">
        <img
          src={beauty}
          alt={t('aboutImageAlt')}
        />
      </div>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <span className="hero-subtitle">
          {t('heroWelcome')}
        </span>

        <h1>
          {t('heroHeadingStart')}
          <br />
          {t('heroHeadingNatural')} <em>{t('heroHeadingBeauty')}</em>
        </h1>

        <p>
          {t('heroDescription')}
        </p>

        <div className="hero-buttons">
          <a href="#booking" className="hero-btn primary">
            {t('appointment')}
            <ArrowRight size={16} />
          </a>

          <a href="#services" className="hero-btn secondary">
            {t('discoverServices')}
          </a>
        </div>
      </div>

    
    </section>
  );
}

export default Hero;
