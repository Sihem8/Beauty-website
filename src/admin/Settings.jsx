
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import './Settings.css';

const initialSettings = {
  salon_name: 'AURELLE',
  description: '',
  phone: '',
  whatsapp: '',
  email: '',
  address: '',
  instagram: '',
  facebook: '',
  logo_url: '',
  opening_time: '09:00',
  closing_time: '19:00',
  closed_day: 'Sunday'
};

function Settings() {
  const [settings, setSettings] = useState(initialSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('salon_settings')
        .select('*')
        .eq('id', 1)
        .single();

      if (error) throw error;

      setSettings({
        ...initialSettings,
        ...data
      });
    } catch (err) {
      console.error('Settings loading error:', err);
      setError(err.message || 'Unable to load salon settings.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSave = async (event) => {
    event.preventDefault();

    setSaving(true);
    setMessage('');
    setError('');

    try {
      const { error } = await supabase
        .from('salon_settings')
        .update({
          ...settings,
          updated_at: new Date().toISOString()
        })
        .eq('id', 1);

      if (error) throw error;

      setMessage('Settings saved successfully!');
    } catch (err) {
      console.error('Settings save error:', err);
      setError(err.message || 'Unable to save settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="settings-loading">Loading settings...</div>;
  }

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <span className="settings-subtitle">CONFIGURATION</span>
          <h2>Salon Settings</h2>
          <p>Manage your salon information and contact details.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="settings-form">

        <section className="settings-card">
          <div className="settings-card-title">
            <span>✦</span>
            <h3>General Information</h3>
          </div>

          <div className="settings-grid">
            <div className="settings-field">
              <label>Salon Name</label>
              <input name="salon_name" value={settings.salon_name} onChange={handleChange} required />
            </div>

            <div className="settings-field">
              <label>Logo URL</label>
              <input name="logo_url" value={settings.logo_url} onChange={handleChange} placeholder="https://example.com/logo.png" />
            </div>

            <div className="settings-field full-width">
              <label>Description</label>
              <textarea name="description" value={settings.description} onChange={handleChange} rows="3" placeholder="Describe your salon..." />
            </div>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-title">
            <span>☎</span>
            <h3>Contact Information</h3>
          </div>

          <div className="settings-grid">
            <div className="settings-field">
              <label>Phone Number</label>
              <input name="phone" type="tel" value={settings.phone} onChange={handleChange} placeholder="+216 XX XXX XXX" />
            </div>

            <div className="settings-field">
              <label>WhatsApp Number</label>
              <input name="whatsapp" type="tel" value={settings.whatsapp} onChange={handleChange} placeholder="+216 XX XXX XXX" />
            </div>

            <div className="settings-field">
              <label>Email Address</label>
              <input name="email" type="email" value={settings.email} onChange={handleChange} placeholder="contact@example.com" />
            </div>

            <div className="settings-field">
              <label>Address</label>
              <input name="address" value={settings.address} onChange={handleChange} placeholder="Salon address" />
            </div>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-title">
            <span>◎</span>
            <h3>Social Media</h3>
          </div>

          <div className="settings-grid">
            <div className="settings-field">
              <label>Instagram URL</label>
              <input name="instagram" value={settings.instagram} onChange={handleChange} placeholder="https://instagram.com/..." />
            </div>

            <div className="settings-field">
              <label>Facebook URL</label>
              <input name="facebook" value={settings.facebook} onChange={handleChange} placeholder="https://facebook.com/..." />
            </div>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-title">
            <span>◷</span>
            <h3>Opening Hours</h3>
          </div>

          <div className="settings-grid">
            <div className="settings-field">
              <label>Opening Time</label>
              <input type="time" name="opening_time" value={settings.opening_time} onChange={handleChange} required />
            </div>

            <div className="settings-field">
              <label>Closing Time</label>
              <input type="time" name="closing_time" value={settings.closing_time} onChange={handleChange} required />
            </div>

            <div className="settings-field">
              <label>Closed Day</label>
              <select name="closed_day" value={settings.closed_day} onChange={handleChange}>
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {message && <p className="settings-success">{message}</p>}
        {error && <p className="settings-error">{error}</p>}

        <button type="submit" className="settings-save" disabled={saving}>
          <span>✓</span>
          {saving ? 'Saving...' : 'Save Settings'}
        </button>

      </form>
    </div>
  );
}

export default Settings;
