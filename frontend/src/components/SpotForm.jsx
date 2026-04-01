import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, X, Image as ImageIcon } from 'lucide-react';

const SpotForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [categories, setCategories] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    country: '',
    city: '',
    address: '',
    category_id: '',
  });

  useEffect(() => {
    fetchCategories();
    if (isEdit) {
      fetchSpotDetails();
    }
  }, [id]);

  const fetchCategories = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/categories');
      setCategories(res.data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const fetchSpotDetails = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/spots/${id}`);
      setFormData({
        name: res.data.name,
        description: res.data.description,
        country: res.data.country,
        city: res.data.city,
        address: res.data.address || '',
        category_id: res.data.category_id,
      });
      if (res.data.image_url) {
        setPreviewUrl(`http://localhost:5000/uploads/${res.data.image_url}`);
      }
    } catch (err) {
      console.error('Error fetching spot details:', err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });
    
    if (selectedFile) {
      data.append('image', selectedFile);
    }

    try {
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/spots/${id}`, data);
      } else {
        await axios.post('http://localhost:5000/api/spots', data);
      }
      navigate('/');
    } catch (err) {
      console.error('Error saving spot:', err);
    }
  };

  return (
    <div className="container">
      <div className="form-container">
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
          {isEdit ? 'Edit Tourist Spot' : 'Add New Tourist Spot'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Spot Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="e.g. Grand Canyon" 
              required 
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              name="description" 
              rows="4" 
              value={formData.description} 
              onChange={handleChange} 
              placeholder="Tell us about this spot..." 
              required
            ></textarea>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Country</label>
              <input 
                type="text" 
                name="country" 
                value={formData.country} 
                onChange={handleChange} 
                placeholder="e.g. USA" 
                required 
              />
            </div>
            <div className="form-group">
              <label>City</label>
              <input 
                type="text" 
                name="city" 
                value={formData.city} 
                onChange={handleChange} 
                placeholder="e.g. Arizona" 
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Address (Optional)</label>
            <input 
              type="text" 
              name="address" 
              value={formData.address} 
              onChange={handleChange} 
              placeholder="Specific location or street" 
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select name="category_id" value={formData.category_id} onChange={handleChange} required>
              <option value="">Select a Category</option>
              {categories.map(cat => (
                <option key={cat.category_id} value={cat.category_id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Upload Image</label>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div 
                style={{ 
                  width: '100px', 
                  height: '100px', 
                  border: '2px dashed #e2e8f0', 
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  backgroundColor: '#f8fafc'
                }}
              >
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <ImageIcon size={32} color="#94a3b8" />
                )}
              </div>
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileChange} 
                style={{ flex: 1 }}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate('/')} className="btn btn-outline">
              <X size={18} /> Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={18} /> {isEdit ? 'Update Spot' : 'Save Spot'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SpotForm;
