
import { Star, Quote } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import './Testimonials.css';

function Testimonials() {
  const { t } = useLanguage();

  const reviews = [
    {
      name: t('reviewName1'),
      service: t('reviewService1'),
      text: t('review1'),
      initial: 'S',
    },
    {
      name: t('reviewName2'),
      service: t('reviewService2'),
      text: t('review2'),
      initial: 'E',
    },
    {
      name: t('reviewName3'),
      service: t('reviewService3'),
      text: t('review3'),
      initial: 'O',
    },
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-header">
        <span>{t('testimonialsSubtitle')}</span>

        <h2>
          {t('testimonialsTitle')}{' '}
          <em>{t('testimonialsTitleAccent')}</em>
        </h2>

        <p>{t('testimonialsDescription')}</p>
      </div>

      <div className="testimonials-grid">
        {reviews.map((review, index) => (
          <article className="testimonial-card" key={review.name}>
            <Quote className="testimonial-quote" size={32} />

            <div className="testimonial-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={15} fill="currentColor" />
              ))}
            </div>

            <p className="testimonial-text">"{review.text}"</p>

            <div className="testimonial-author">
              <div className="testimonial-avatar">
                {review.initial}
              </div>

              <div>
                <h3>{review.name}</h3>
                <span>{review.service}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
