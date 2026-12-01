
import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { supabase } from '../lib/supabase';
import './Booking.css';

function Booking() {
  const { t } = useLanguage();

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError('');

    const form = event.currentTarget;
    const formData = new FormData(form);

    const appointment = {
      customer_name: formData.get('customer_name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      service: formData.get('service'),
      appointment_date: formData.get('appointment_date'),
      appointment_time: formData.get('appointment_time'),
      message: formData.get('message') || null,
      status: 'pending',
    };

    try {
      const { error: bookingError } = await supabase
        .from('appointments')
        .insert([appointment]);

      if (bookingError) {
        throw bookingError;
      }

      console.log('Appointment successfully saved!');

      setSubmitted(true);
      form.reset();

    } catch (err) {
      console.error('BOOKING ERROR:', err);
      setError(err.message || t('bookingError'));

    } finally {
      setLoading(false);
    }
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

            <form
              className="booking-form"
              onSubmit={handleSubmit}
            >

              <div className="booking-field">
                <label>{t('bookingName')}</label>
                <input
                  type="text"
                  name="customer_name"
                  placeholder={t('bookingName')}
                  required
                />
              </div>

              <div className="booking-row">

                <div className="booking-field">
                  <label>{t('bookingEmail')}</label>
                  <input
                    type="email"
                    name="email"
                    placeholder={t('bookingEmail')}
                    required
                  />
                </div>

                <div className="booking-field">
                  <label>{t('bookingPhone')}</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder={t('bookingPhone')}
                    required
                  />
                </div>

              </div>

              <div className="booking-field">
                <label>{t('bookingService')}</label>

                <select
                  name="service"
                  required
                  defaultValue=""
                >
                  <option value="" disabled>
                    {t('bookingSelectService')}
                  </option>

                  <option value="facial">
                    {t('bookingFacial')}
                  </option>

                  <option value="hair">
                    {t('bookingHair')}
                  </option>

                  <option value="nails">
                    {t('bookingNails')}
                  </option>

                  <option value="body">
                    {t('bookingBody')}
                  </option>
                </select>
              </div>

              <div className="booking-row">

                <div className="booking-field">
                  <label>{t('bookingDate')}</label>

                  <input
                    type="date"
                    name="appointment_date"
                    min={new Date().toLocaleDateString('en-CA')}
                    required
                  />
                </div>

                <div className="booking-field">
                  <label>{t('bookingTime')}</label>

                  <select
                    name="appointment_time"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      {t('bookingTime')}
                    </option>

                    <option value="morning">
                      {t('bookingMorning')}
                    </option>

                    <option value="afternoon">
                      {t('bookingAfternoon')}
                    </option>

                    <option value="evening">
                      {t('bookingEvening')}
                    </option>
                  </select>
                </div>

              </div>

              <div className="booking-field">
                <label>{t('bookingMessage')}</label>

                <textarea
                  name="message"
                  rows="4"
                  placeholder={t('bookingMessagePlaceholder')}
                />
              </div>

              {error && (
                <p className="booking-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="booking-submit"
                disabled={loading}
              >
                {loading
                  ? t('bookingSending')
                  : t('bookingSubmit')}

                {!loading && <ArrowRight size={17} />}
              </button>

              <p className="booking-note">
                {t('bookingNote')}
              </p>

            </form>
          )}

        </div>
      </div>
    </section>
  );
}

export default Booking;
