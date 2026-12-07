
import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { supabase } from '../lib/supabase';
import { withoutHairstyleService } from '../lib/serviceFilters';
import './Booking.css';

function Booking() {
  const { t } = useLanguage();

  const [submitted, setSubmitted] = useState(false);
  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const [availableTimes, setAvailableTimes] = useState([]);
  const [timesLoading, setTimesLoading] = useState(false);

  // Fetch active services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        if (!supabase) throw new Error('Supabase is not configured.');

        const { data, error } = await supabase
          .from('services')
          .select('*')
          .eq('active', true)
          .order('created_at', { ascending: true });

        if (error) throw error;
        setServices(withoutHairstyleService(data));
      } catch (err) {
        console.error('Error fetching services:', err);
      } finally {
        setServicesLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Fetch available times when date and service are selected
  useEffect(() => {
    if (!selectedDate || !selectedService || !supabase) {
      setAvailableTimes([]);
      setSelectedTime('');
      return;
    }

    let cancelled = false;

    const fetchAvailableTimes = async () => {
      setTimesLoading(true);
      setAvailableTimes([]);
      setSelectedTime('');
      setError('');

      try {
        const { data, error } = await supabase.rpc(
          'get_available_appointment_slots',
          {
            p_date: selectedDate,
            p_service: selectedService,
          }
        );

        if (error) throw error;

        if (!cancelled) {
          const now = new Date();
          const today = now.toLocaleDateString('en-CA');

          const filteredTimes = (data || [])
            .map((slot) => slot.appointment_time)
            .filter((time) => {
              if (selectedDate !== today) return true;

              const [hours, minutes] = time.split(':').map(Number);
              const slotDate = new Date();
              slotDate.setHours(hours, minutes, 0, 0);

              return slotDate > now;
            });

          setAvailableTimes(filteredTimes);
        }
      } catch (err) {
        console.error('Availability error:', err);
        if (!cancelled) {
          setError(err.message || t('bookingAvailabilityError'));
        }
      } finally {
        if (!cancelled) setTimesLoading(false);
      }
    };

    fetchAvailableTimes();

    return () => {
      cancelled = true;
    };
  }, [selectedDate, selectedService, t]);

  // Submit appointment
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
      service: selectedService,
      appointment_date: selectedDate,
      appointment_time: selectedTime,
      message: formData.get('message') || null,
      status: 'pending',
    };

    try {
      if (!supabase) throw new Error('Supabase is not configured.');

      if (!selectedTime || !availableTimes.includes(selectedTime)) {
        throw new Error(t('bookingSelectAvailableTime'));
      }

      const { error: bookingError } = await supabase
        .from('appointments')
        .insert([appointment]);

      if (bookingError) {
        if (
          bookingError.message?.includes(
            'This time slot is already reserved'
          )
        ) {
          setError(t('bookingSlotUnavailable'));
          return;
        }

        throw bookingError;
      }

      setSubmitted(true);
      form.reset();
      setSelectedService('');
      setSelectedDate('');
      setSelectedTime('');
      setAvailableTimes([]);
    } catch (err) {
      console.error('BOOKING ERROR:', err);
      setError(err.message || t('bookingUnexpectedError'));
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toLocaleDateString('en-CA');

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
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  disabled={servicesLoading || services.length === 0}
                >
                  <option value="" disabled>
                    {t('bookingSelectService')}
                  </option>

                  {services.map((service) => (
                    <option key={service.id} value={service.name}>
                      {service.name} - {service.price} DT
                    </option>
                  ))}
                </select>
              </div>

              <div className="booking-row">
                <div className="booking-field">
                  <label>{t('bookingDate')}</label>
                  <input
                    type="date"
                    name="appointment_date"
                    min={today}
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>

                <div className="booking-field">
                  <label>{t('bookingTime')}</label>
                  <select
                    name="appointment_time"
                    required
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    disabled={!selectedDate || !selectedService || timesLoading}
                  >
                    <option value="">
                      {!selectedDate || !selectedService
                        ? t('bookingSelectDateService')
                        : timesLoading
                        ? t('bookingLoadingTimes')
                        : availableTimes.length === 0
                        ? t('bookingNoAvailableTimes')
                        : t('bookingSelectTime')}
                    </option>

                    {availableTimes.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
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
                disabled={
                  loading ||
                  servicesLoading ||
                  timesLoading ||
                  !selectedTime
                }
              >
                {loading ? t('bookingSending') : t('bookingSubmit')}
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
