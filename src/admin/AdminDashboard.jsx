
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  LogOut,
  RefreshCw,
  Users
} from 'lucide-react';

import { supabase } from '../lib/supabase';
import './AdminDashboard.css';
import AppointmentCalendar from './AppointmentCalendar';
import Customers from './Customers';

const ADMIN_ID = '135d57dd-b1ed-4a90-aa20-de867b0ed685';

function AdminDashboard() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    checkAdmin();
  }, []);

  const checkAdmin = async () => {
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user || data.user.id !== ADMIN_ID) {
      await supabase.auth.signOut();
      navigate('/admin');
      return;
    }

    fetchAppointments();
  };

  const fetchAppointments = async () => {
    setLoading(true);
    setError('');

    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error(error);
      setError(error.message);
    } else {
      setAppointments(data || []);
    }

    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    const { error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id);

    if (error) {
      alert(error.message);
      return;
    }

    fetchAppointments();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin');
  };

  const pending = appointments.filter(
    (item) => item.status === 'pending'
  ).length;

  const confirmed = appointments.filter(
    (item) => item.status === 'confirmed'
  ).length;

  const cancelled = appointments.filter(
    (item) => item.status === 'cancelled'
  ).length;

  const stats = [
    {
      title: 'Total Appointments',
      value: appointments.length,
      icon: CalendarDays
    },
    {
      title: 'Pending Requests',
      value: pending,
      icon: Clock
    },
    {
      title: 'Confirmed',
      value: confirmed,
      icon: CheckCircle2
    },
    {
      title: 'Cancelled',
      value: cancelled,
      icon: XCircle
    }
  ];

  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">
        <div className="dashboard-logo">
          AURELLE
          <span>BEAUTY & WELLNESS</span>
        </div>

        <div className="sidebar-menu">
          <p className="sidebar-label">MAIN MENU</p>

          <div className="sidebar-item active">
            <CalendarDays size={18} />
            Appointments
          </div>

          <div className="sidebar-item">
            <Users size={18} />
            Customers
          </div>
        </div>

        <button
          className="dashboard-logout"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          Log out
        </button>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <span className="dashboard-subtitle">
              BEAUTY & WELLNESS MANAGEMENT
            </span>
            <h1>Welcome <em>Back</em></h1>
            <p>Here's what's happening at your salon.</p>
          </div>

          <button
            className="refresh-button"
            onClick={fetchAppointments}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </header>

        <section className="dashboard-stats">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.title}>
                <div className="stat-icon">
                  <Icon size={21} />
                </div>

                <div>
                  <p>{stat.title}</p>
                  <h2>{stat.value}</h2>
                </div>
              </div>
            );
          })}
        </section>

        <section className="appointments-section">
          <AppointmentCalendar appointments={appointments} />
          <Customers appointments={appointments} />
          <div className="appointments-heading">
            <div>
              <span className="dashboard-subtitle">
                YOUR CLIENTS
              </span>
              <h2>Recent Appointments</h2>
            </div>
          </div>

          {error && (
            <p className="dashboard-error">{error}</p>
          )}

          {loading ? (
            <p className="dashboard-message">
              Loading appointments...
            </p>
          ) : appointments.length === 0 ? (
            <p className="dashboard-message">
              No appointments yet.
            </p>
          ) : (

            <div className="appointments-table-wrapper">
              <table className="appointments-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {appointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td>
                        <strong>{appointment.customer_name}</strong>
                        <span>{appointment.email}</span>
                        <span>{appointment.phone}</span>
                      </td>

                      <td>{appointment.service}</td>

                      <td>{appointment.appointment_date}</td>

                      <td>{appointment.appointment_time}</td>

                      <td>
                        <span className={`status-badge ${appointment.status}`}>
                          {appointment.status}
                        </span>
                      </td>

                      <td>
                        <div className="appointment-actions">

                          {appointment.status !== 'confirmed' && (
                            <button
                              className="confirm-action"
                              onClick={() =>
                                updateStatus(appointment.id, 'confirmed')
                              }
                            >
                              Confirm
                            </button>
                          )}

                          {appointment.status !== 'cancelled' && (
                            <button
                              className="cancel-action"
                              onClick={() =>
                                updateStatus(appointment.id, 'cancelled')
                              }
                            >
                              Cancel
                            </button>
                          )}

                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default AdminDashboard;
