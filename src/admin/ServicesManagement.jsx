
import { useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Scissors,
  ImagePlus
} from 'lucide-react';

import { supabase } from '../lib/supabase';
import './ServicesManagement.css';

const BUCKET = 'service-images';

function ServicesManagement() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const emptyForm = {
    name: '',
    description: '',
    price: '',
    duration: 60,
    category: 'Beauty',
    active: true
  };

  const [form, setForm] = useState(emptyForm);

  // Fetch ALL services, including inactive ones
  const fetchServices = async () => {
    setLoading(true);
    setError('');

    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Fetch services error:', error);
      setError(error.message);
    } else {
      setServices(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Get image storage path from its public URL
  const getStoragePath = (url) => {
    if (!url) return null;

    const marker = `/object/public/${BUCKET}/`;
    const index = url.indexOf(marker);

    if (index === -1) return null;

    return decodeURIComponent(url.substring(index + marker.length));
  };

  // Select an image
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please select a JPG, PNG or WEBP image.');
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5 MB.');
      event.target.value = '';
      return;
    }

    setError('');
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // Open form for a new service
  const handleAdd = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setImageFile(null);
    setImagePreview('');
    setError('');
    setShowForm(true);
  };

  // Open form for editing
  const handleEdit = (service) => {
    setEditingId(service.id);

    setForm({
      name: service.name || '',
      description: service.description || '',
      price: service.price ?? '',
      duration: service.duration || 60,
      category: service.category || 'Beauty',
      active: service.active
    });

    setImageFile(null);
    setImagePreview(service.image_url || '');
    setError('');
    setShowForm(true);
  };

  // Upload image to Supabase Storage
  const uploadImage = async () => {
    if (!imageFile) return null;

    const safeName = imageFile.name
      .replace(/[^a-zA-Z0-9.-]/g, '-');

    const filePath = `${Date.now()}-${crypto.randomUUID()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(filePath, imageFile, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  // Save service
  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError('');

    let uploadedImageUrl = null;

    try {
      let imageUrl = imagePreview || null;

      if (imageFile) {
        uploadedImageUrl = await uploadImage();
        imageUrl = uploadedImageUrl;
      }

      const serviceData = {
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        duration: Number(form.duration),
        category: form.category.trim(),
        active: form.active,
        image_url: imageUrl
      };

      if (
        !serviceData.name ||
        !serviceData.category ||
        !Number.isFinite(serviceData.price) ||
        serviceData.price < 0 ||
        !Number.isFinite(serviceData.duration) ||
        serviceData.duration <= 0
      ) {
        throw new Error('Please enter valid service information.');
      }

      let saveError = null;
      let oldImageUrl = null;

      if (editingId) {
        const oldService = services.find(
          (service) => service.id === editingId
        );

        oldImageUrl = oldService?.image_url || null;

        const { error } = await supabase
          .from('services')
          .update(serviceData)
          .eq('id', editingId);

        saveError = error;
      } else {
        const { error } = await supabase
          .from('services')
          .insert([serviceData]);

        saveError = error;
      }

      if (saveError) throw saveError;

      // Remove previous image only after successful database update
      if (
        editingId &&
        imageFile &&
        oldImageUrl
      ) {
        const oldPath = getStoragePath(oldImageUrl);

        if (oldPath) {
          const { error: removeError } = await supabase.storage
            .from(BUCKET)
            .remove([oldPath]);

          if (removeError) {
            console.error('Old image cleanup error:', removeError);
          }
        }
      }

      setShowForm(false);
      setEditingId(null);
      setForm({ ...emptyForm });
      setImageFile(null);
      setImagePreview('');

      await fetchServices();

    } catch (err) {
      console.error('Save service error:', err);

      // Clean up newly uploaded image if saving failed
      if (uploadedImageUrl) {
        const newPath = getStoragePath(uploadedImageUrl);

        if (newPath) {
          await supabase.storage
            .from(BUCKET)
            .remove([newPath]);
        }
      }

      setError(err.message || 'Could not save service.');
    } finally {
      setSaving(false);
    }
  };

  // Activate / deactivate service
  const toggleActive = async (service) => {
    const { error } = await supabase
      .from('services')
      .update({ active: !service.active })
      .eq('id', service.id);

    if (error) {
      setError(error.message);
      return;
    }

    fetchServices();
  };

  // Delete service
  const deleteService = async (service) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${service.name}"?`
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', service.id);

    if (error) {
      setError(error.message);
      return;
    }

    if (service.image_url) {
      const path = getStoragePath(service.image_url);

      if (path) {
        const { error: imageError } = await supabase.storage
          .from(BUCKET)
          .remove([path]);

        if (imageError) {
          console.error('Image deletion error:', imageError);
        }
      }
    }

    fetchServices();
  };

  return (
    <section className="services-management">

      <div className="services-management-header">
        <div>
          <span className="dashboard-subtitle">
            BEAUTY & WELLNESS
          </span>

          <h2>Services Management</h2>

          <p>Manage your salon services, prices and images.</p>
        </div>

        <button
          className="add-service-button"
          onClick={handleAdd}
        >
          <Plus size={17} />
          Add Service
        </button>
      </div>

      {error && (
        <div className="services-management-error">
          {error}
        </div>
      )}

      {showForm && (
        <form
          className="service-form-card"
          onSubmit={handleSubmit}
        >
          <div className="service-form-header">
            <h3>
              {editingId ? 'Edit Service' : 'Add New Service'}
            </h3>

            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setError('');
              }}
            >
              <X size={20} />
            </button>
          </div>

          <div className="service-form-grid">

            <div>
              <label>Service Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="e.g. Facial Treatments"
                required
              />
            </div>

            <div>
              <label>Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                placeholder="e.g. Facial"
                required
              />
            </div>

            <div>
              <label>Price (DT)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: e.target.value })
                }
                required
              />
            </div>

            <div>
              <label>Duration (minutes)</label>
              <input
                type="number"
                min="1"
                value={form.duration}
                onChange={(e) =>
                  setForm({ ...form, duration: e.target.value })
                }
                required
              />
            </div>

            <div className="service-description-field">
              <label>Description</label>
              <textarea
                rows="4"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Describe this service..."
              />
            </div>

            <div className="service-image-upload">
              <label>Service Image</label>

              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Service preview"
                  className="service-image-preview"
                />
              ) : (
                <div className="service-image-placeholder">
                  <ImagePlus size={30} />
                  <span>No image selected</span>
                </div>
              )}

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
              />

              <small>
                JPG, PNG or WEBP. Maximum size: 5 MB.
              </small>
            </div>

            <div className="service-active-checkbox">
              <input
                type="checkbox"
                id="service-active"
                checked={form.active}
                onChange={(e) =>
                  setForm({ ...form, active: e.target.checked })
                }
              />

              <label htmlFor="service-active">
                Active service (visible on website)
              </label>
            </div>

          </div>

          <button
            type="submit"
            className="save-service-button"
            disabled={saving}
          >
            {saving
              ? 'Saving...'
              : editingId
                ? 'Update Service'
                : 'Save Service'}
          </button>
        </form>
      )}

      {loading ? (
        <p className="services-management-message">
          Loading services...
        </p>
      ) : services.length === 0 ? (
        <div className="services-management-empty">
          <Scissors size={35} />
          <h3>No services yet</h3>
          <p>Click Add Service to create your first service.</p>
        </div>
      ) : (
        <div className="managed-services-grid">

          {services.map((service) => (
            <article
              className="managed-service-card"
              key={service.id}
            >

              {service.image_url && (
                <img
                  src={service.image_url}
                  alt={service.name}
                  className="managed-service-image"
                />
              )}

              <div className="managed-service-top">
                <div className="managed-service-icon">
                  <Scissors size={20} />
                </div>

                <span
                  className={`service-active-badge ${
                    service.active ? 'active' : 'inactive'
                  }`}
                >
                  {service.active ? 'Active' : 'Inactive'}
                </span>
              </div>

              <span className="managed-service-category">
                {service.category}
              </span>

              <h3>{service.name}</h3>

              <p>{service.description}</p>

              <div className="managed-service-details">
                <strong>{service.price} DT</strong>
                <span>{service.duration} min</span>
              </div>

              <div className="managed-service-actions">

                <button
                  type="button"
                  onClick={() => handleEdit(service)}
                >
                  <Pencil size={14} />
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => toggleActive(service)}
                >
                  {service.active ? 'Deactivate' : 'Activate'}
                </button>

                <button
                  type="button"
                  className="delete-service-button"
                  onClick={() => deleteService(service)}
                >
                  <Trash2 size={14} />
                </button>

              </div>
            </article>
          ))}

        </div>
      )}

    </section>
  );
}

export default ServicesManagement;
