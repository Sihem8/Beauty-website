
import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

import faceImage from '../assets/images/face.jpeg';
import hairImage from '../assets/images/hair.jpeg';
import nailsImage from '../assets/images/nails.jpeg';
import bodyImage from '../assets/images/body.jpeg';

import { useLanguage } from './LanguageContext';
import { supabase } from '../lib/supabase';
import { withoutHairstyleService } from '../lib/serviceFilters';

import './Services.css';

function Services() {
  const { t } = useLanguage();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch active services from Supabase
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data, error } = await supabase
          .from('services')
          .select('*')
          .eq('active', true)
          .order('created_at', { ascending: true });

        if (error) {
          console.error('Error fetching services:', error);
          return;
        }

        console.log('Services loaded:', data);
        setServices(withoutHairstyleService(data));

      } catch (error) {
        console.error('Services error:', error);

      } finally {
        setLoading(false);
      }
    };

    if (supabase) {
      fetchServices();
    } else {
      console.error('Supabase is not configured.');
      setLoading(false);
    }
  }, []);

  // Select the correct image for each service
  const getServiceImage = (service) => {
    const imageUrl = service.image_url?.trim();

    // Use uploaded Supabase Storage images when a complete URL exists
    if (
      imageUrl?.startsWith('https://') ||
      imageUrl?.startsWith('http://')
    ) {
      return imageUrl;
    }

    // Use original local images as fallback
    const category = `${service.category || ''} ${service.name || ''}`.toLowerCase();

    if (category.includes('hair')) {
      return hairImage;
    }

    if (category.includes('nail')) {
      return nailsImage;
    }

    if (
      category.includes('facial') ||
      category.includes('face') ||
      category.includes('skin')
    ) {
      return faceImage;
    }

    if (category.includes('body')) {
      return bodyImage;
    }

    return bodyImage;
  };

  return (
    <section className="services" id="services">

      {/* Services Header */}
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

      {/* Loading State */}
      {loading ? (
        <p>{t('servicesLoading') || 'Loading services...'}</p>

      ) : services.length === 0 ? (

        /* Empty State */
        <p>{t('servicesEmpty') || 'No services available.'}</p>

      ) : (

        /* Services Cards */
        <div className="services-grid">

          {services.map((service, index) => (
            <article className="service-card" key={service.id}>

              <div className="service-image">

                <img
                  src={getServiceImage(service)}
                  alt={service.name}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = getServiceImage({
                      ...service,
                      image_url: null,
                    });
                  }}
                />

                <span className="service-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <a
                  href="#booking"
                  className="service-arrow"
                  aria-label={`${t('bookNow')} ${service.name}`}
                >
                  <ArrowUpRight size={20} />
                </a>

              </div>

              <div className="service-info">

                <h3>{service.name}</h3>

                <p>{service.description}</p>

                <div className="service-bottom">

                  <span>
                    {t('from')} {service.price} DT
                  </span>

                  <a href="#booking">
                    {t('bookNow')}
                  </a>

                </div>

              </div>

            </article>
          ))}

        </div>
      )}

      {/* Services Footer */}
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
