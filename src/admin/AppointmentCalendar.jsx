
import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import './AppointmentCalendar.css';
function AppointmentCalendar({ appointments = [] }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(
    new Date().toLocaleDateString('en-CA')
  );

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const calendarDays = useMemo(() => {
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }

    return days;
  }, [firstDay, daysInMonth]);

  const appointmentsByDate = appointments.reduce((result, appointment) => {
    const date = appointment.appointment_date;

    if (!result[date]) {
      result[date] = [];
    }

    result[date].push(appointment);
    return result;
  }, {});

  const selectedAppointments = appointmentsByDate[selectedDate] || [];

  const changeMonth = (direction) => {
    setCurrentDate(new Date(year, month + direction, 1));
  };

  const selectDay = (day) => {
    if (!day) return;

    const date = new Date(year, month, day);
    setSelectedDate(date.toLocaleDateString('en-CA'));
  };

  return (
    <section className="appointment-calendar">

      <div className="calendar-header">
        <div>
          <span className="dashboard-subtitle">SCHEDULE</span>
          <h2>Appointment Calendar</h2>
        </div>

        <div className="calendar-navigation">
          <button onClick={() => changeMonth(-1)} aria-label="Previous month">
            <ChevronLeft size={18} />
          </button>

          <span>{monthName}</span>

          <button onClick={() => changeMonth(1)} aria-label="Next month">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="calendar-grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div className="calendar-weekday" key={day}>
            {day}
          </div>
        ))}

        {calendarDays.map((day, index) => {
          const date = day
            ? new Date(year, month, day).toLocaleDateString('en-CA')
            : null;

          const dayAppointments = date
            ? appointmentsByDate[date] || []
            : [];

          const isSelected = date === selectedDate;

          const isToday =
            date === new Date().toLocaleDateString('en-CA');

          return (
            <button
              key={index}
              type="button"
              className={`calendar-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
              disabled={!day}
              onClick={() => selectDay(day)}
            >
              {day && (
                <>
                  <span>{day}</span>

                  {dayAppointments.length > 0 && (
                    <div className="calendar-dots">
                      {dayAppointments.slice(0, 3).map((appointment) => (
                        <i
                          key={appointment.id}
                          className={`calendar-dot ${appointment.status}`}
                        />
                      ))}

                      {dayAppointments.length > 3 && (
                        <small>+{dayAppointments.length - 3}</small>
                      )}
                    </div>
                  )}
                </>
              )}
            </button>
          );
        })}
      </div>

      <div className="calendar-legend">
        <span><i className="calendar-dot pending" /> Pending</span>
        <span><i className="calendar-dot confirmed" /> Confirmed</span>
        <span><i className="calendar-dot cancelled" /> Cancelled</span>
      </div>

      <div className="selected-date-appointments">
        <div className="selected-date-title">
          <CalendarDays size={19} />
          <h3>
            {new Date(`${selectedDate}T12:00:00`).toLocaleDateString(
              'en-US',
              { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
            )}
          </h3>
        </div>

        {selectedAppointments.length === 0 ? (
          <p className="calendar-empty">
            No appointments scheduled for this date.
          </p>
        ) : (
          selectedAppointments.map((appointment) => (
            <div className="calendar-appointment" key={appointment.id}>
              <div>
                <strong>{appointment.customer_name}</strong>
                <span>{appointment.service}</span>
                <small>{appointment.appointment_time}</small>
              </div>

              <span className={`status-badge ${appointment.status}`}>
                {appointment.status}
              </span>
            </div>
          ))
        )}
      </div>

    </section>
  );
}

export default AppointmentCalendar;
