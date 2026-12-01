
import { useMemo, useState } from 'react';
import { Search, Users, Mail, Phone, CalendarDays } from 'lucide-react';
import './Customers.css';
function Customers({ appointments = [] }) {
  const [search, setSearch] = useState('');

  const customers = useMemo(() => {
    const grouped = {};

    appointments.forEach((appointment) => {
      const email = appointment.email?.toLowerCase();

      if (!email) return;

      if (!grouped[email]) {
        grouped[email] = {
          name: appointment.customer_name,
          email: appointment.email,
          phone: appointment.phone,
          appointments: [],
        };
      }

      grouped[email].appointments.push(appointment);
    });

    return Object.values(grouped).map((customer) => ({
      ...customer,
      totalAppointments: customer.appointments.length,
      lastBooking: customer.appointments
        .map((item) => item.appointment_date)
        .sort()
        .reverse()[0],
    })).sort((a, b) =>
      (b.lastBooking || '').localeCompare(a.lastBooking || '')
    );
  }, [appointments]);

  const filteredCustomers = customers.filter((customer) => {
    const term = search.toLowerCase();

    return (
      customer.name?.toLowerCase().includes(term) ||
      customer.email?.toLowerCase().includes(term) ||
      customer.phone?.toLowerCase().includes(term)
    );
  });

  return (
    <section className="customers-section">

      <div className="customers-header">
        <div>
          <span className="dashboard-subtitle">YOUR CLIENTS</span>
          <h2>Customer Management</h2>
          <p>Manage and discover your salon customers.</p>
        </div>

        <div className="customers-total">
          <Users size={20} />
          <div>
            <strong>{customers.length}</strong>
            <span>Total Customers</span>
          </div>
        </div>
      </div>

      <div className="customers-search">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search by name, email or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredCustomers.length === 0 ? (
        <div className="customers-empty">
          <Users size={35} />
          <h3>No customers found</h3>
          <p>Customers will appear here after submitting a booking.</p>
        </div>
      ) : (
        <div className="customers-table-wrapper">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact</th>
                <th>Appointments</th>
                <th>Last Booking</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.email}>
                  <td>
                    <div className="customer-name">
                      <div className="customer-avatar">
                        {customer.name?.charAt(0).toUpperCase()}
                      </div>
                      <strong>{customer.name}</strong>
                    </div>
                  </td>

                  <td>
                    <div className="customer-contact">
                      <span>
                        <Mail size={14} />
                        {customer.email}
                      </span>
                      <span>
                        <Phone size={14} />
                        {customer.phone}
                      </span>
                    </div>
                  </td>

                  <td>
                    <span className="customer-count">
                      {customer.totalAppointments}
                    </span>
                  </td>

                  <td>
                    <span className="customer-date">
                      <CalendarDays size={14} />
                      {customer.lastBooking || '—'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </section>
  );
}

export default Customers;
