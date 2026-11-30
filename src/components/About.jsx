
import { ArrowUpRight, Sparkles } from 'lucide-react';
import aboutImage from '../assets/images/spa.png';
import { useLanguage } from './LanguageContext';
import './About.css';

function About() {
  const { t } = useLanguage();

  return (
    <section className="about" id="about">

      <div className="about-image">
        <img
        src={aboutImage}
        alt={t('aboutImageAlt')}
        />

        <div className="about-image-caption">
          <Sparkles size={18} />
          <span>{t('aboutImageCaption')}</span>
        </div>
      </div>

      <div className="about-content">
        <span className="about-subtitle">
          {t('aboutSubtitle')}
        </span>

        <h2>
          {t('aboutHeadingStart')}
          <br />
          <em>{t('aboutHeadingEnd')}</em>
        </h2>

        <p>
          {t('aboutParagraphOne')}
        </p>

        <p>
          {t('aboutParagraphTwo')}
        </p>

        <a href="#services" className="about-link">
          {t('discoverServices')}
          <ArrowUpRight size={17} />
        </a>
      </div>

    </section>
  );
}

export default About;
