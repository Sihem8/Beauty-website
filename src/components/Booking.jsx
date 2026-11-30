
import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import './Booking.css';

function Booking() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="booking" id="booking">
      <div className="booking-container">

        <div className="booking-intro">
          <span className="booking-subtitle">
            {t('bookingSubtitle')}
          </span>

          <h2>
            {t('bookingTitle')}
            <br />
            <em>{t('bookingTitleAccent')}</em>
          </h2>

          <p>{t('bookingDescription')}</p>

          <div className="booking-decoration">
            AURELLE
            <span>BEAUTY & WELLNESS</span>
          </div>
        </div>

        <div className="booking-form-container">

          {submitted ? (
            <div className="booking-success">
              <CheckCircle2 size={48} />
              <h3>{t('bookingSuccess')}</h3>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit}>

              <div className="booking-field">
                <label>{t('bookingName')}</label>
                <input type="text" placeholder={t('bookingName')} required />
              </div>

              <div className="booking-row">
                <div className="booking-field">
                  <label>{t('bookingEmail')}</label>
                  <input type="email" placeholder={t('bookingEmail')} required />
                </div>

                <div className="booking-field">
                  <label>{t('bookingPhone')}</label>
                  <input type="tel" placeholder={t('bookingPhone')} required />
                </div>
              </div>

              <div className="booking-field">
                <label>{t('bookingService')}</label>
                <select required defaultValue="">
                  <option value="" disabled>
                    {t('bookingSelectService')}
                  </option>
                  <option value="facial">{t('bookingFacial')}</option>
                  <option value="hair">{t('bookingHair')}</option>
                  <option value="nails">{t('bookingNails')}</option>
                  <option value="body">{t('bookingBody')}</option>
                </select>
              </div>

              <div className="booking-row">
                <div className="booking-field">
                  <label>{t('bookingDate')}</label>
                  <input type="date" required />
                </div>

                <div className="booking-field">
                  <label>{t('bookingTime')}</label>
                  <select required defaultValue="">
                    <option value="" disabled>
                      {t('bookingTime')}
                    </option>
                    <option value="morning">{t('bookingMorning')}</option>
                    <option value="afternoon">{t('bookingAfternoon')}</option>
                    <option value="evening">{t('bookingEvening')}</option>
                  </select>
                </div>
              </div>

              <div className="booking-field">
                <label>{t('bookingMessage')}</label>
                <textarea
                  rows="4"
                  placeholder={t('bookingMessagePlaceholder')}
                />
              </div>

              <button type="submit" className="booking-submit">
                {t('bookingSubmit')}
                <ArrowRight size={17} />
              </button>

              <p className="booking-note">{t('bookingNote')}</p>

            </form>
          )}

        </div>
      </div>
    </section>
  );
}

export default Booking;
