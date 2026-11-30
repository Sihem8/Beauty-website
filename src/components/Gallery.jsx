import { ArrowUpRight } from 'lucide-react';
import beautyExperienceImage from '../assets/images/beautyexperience.jpeg';
import skincareImage from '../assets/images/skincar.jpeg';
import hairstylingImage from '../assets/images/hairstyling.jpeg';
import nailsStyleImage from '../assets/images/nailsstyle.jpeg';
import relaxImage from '../assets/images/relax.jpeg';
import { useLanguage } from './LanguageContext';
import './Gallery.css';

function Gallery() {
  const { t } = useLanguage();

  const photos = [
    {
      image: beautyExperienceImage,
      label: t('galleryLabel1'),
      className: 'gallery-large',
    },
    {
      image: skincareImage,
      label: t('galleryLabel2'),
      className: 'gallery-skincare',
    },
    {
      image: hairstylingImage,
      label: t('galleryLabel3'),
      className: '',
    },
    {
      image: nailsStyleImage,
      label: t('galleryLabel4'),
      className: '',
    },
    {
      image: relaxImage,
      label: t('galleryLabel5'),
      className: 'gallery-wide',
    },
  ];

  return (
    <section className="gallery" id="gallery">
      <div className="gallery-header">
        <span className="gallery-subtitle">{t('gallerySubtitle')}</span>

        <h2>
          {t('galleryTitle')} <em>{t('galleryTitleAccent')}</em>
        </h2>

        <p>{t('galleryDescription')}</p>
      </div>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <div
            className={`gallery-item ${photo.className}`}
            key={photo.image}
          >
            <img src={photo.image} alt={photo.label} />
            <div className="gallery-caption">
              <span>{photo.label}</span>
              <span>0{index + 1}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="gallery-bottom">
        <span>AURELLE — BEAUTY & WELLNESS</span>

        <a href="#booking">
          {t('galleryButton')}
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}

export default Gallery;