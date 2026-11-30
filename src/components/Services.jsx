
import { ArrowUpRight } from 'lucide-react';
import faceImage from '../assets/images/face.jpeg';
import hairImage from '../assets/images/hair.jpeg';
import nailsImage from '../assets/images/nails.jpeg';
import bodyImage from '../assets/images/body.jpeg';
import { useLanguage } from './LanguageContext';
import './Services.css';

function Services() {
  const { t } = useLanguage();

  const services = [
    {
      number: '01',
      title: t('facialTitle'),
      description: t('facialDescription'),
      price: '80 DT',
      image: faceImage,
    },
    {
      number: '02',
      title: t('hairTitle'),
      description: t('hairDescription'),
      price: '60 DT',
      image: hairImage,
    },
    {
      number: '03',
      title: t('nailsTitle'),
      description: t('nailsDescription'),
      price: '35 DT',
      image: nailsImage,
    },
    {
      number: '04',
      title: t('bodyTitle'),
      description: t('bodyDescription'),
      price: '100 DT',
      image: bodyImage,
    },
  ];

  return (
    <section className="services" id="services">
      <div className="services-header">
        <div>
          <span className="services-subtitle">
            {t('servicesSubtitle')}
          </span>

          <h2>
            {t('servicesTitle')} <em>{t('servicesTitleAccent')}</em>
          </h2>
        </div>

        <p>{t('servicesDescription')}</p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <div className="service-image">
              <img src={service.image} alt={service.title} />

              <span className="service-number">{service.number}</span>

              <a
                href="#booking"
                className="service-arrow"
                aria-label={`${t('bookNow')} ${service.title}`}
              >
                <ArrowUpRight size={20} />
              </a>
            </div>

            <div className="service-info">
              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <div className="service-bottom">
                <span>{t('from')} {service.price}</span>
                <a href="#booking">{t('bookNow')}</a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="services-footer">
        <span>{t('servicesFooter')}</span>

        <a href="#booking">
          {t('allTreatments')}
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

export default Services;
