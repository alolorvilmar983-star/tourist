import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { MapPin, Edit, Trash2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const SpotList = () => {
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSpots();
  }, []);

  const fetchSpots = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/spots');
      setSpots(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching spots:', err);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this tourist spot?')) {
      try {
        await axios.delete(`http://localhost:5000/api/spots/${id}`);
        setSpots(spots.filter(spot => spot.spot_id !== id));
      } catch (err) {
        console.error('Error deleting spot:', err);
      }
    }
  };

  const filteredSpots = spots.filter(spot => 
    spot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    spot.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading...</div>;

  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Explore the World's Wonders</h1>
          <p>Discover and manage the most beautiful tourist destinations across the globe.</p>
          
          <div style={{ maxWidth: '500px', margin: '2rem auto', position: 'relative' }}>
            <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} size={20} />
            <input 
              type="text" 
              placeholder="Search spots or cities..." 
              className="form-group" 
              style={{ paddingLeft: '3rem', borderRadius: '50px', margin: 0 }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      <div className="container">
        <div className="spots-grid">
          {filteredSpots.map(spot => (
            <div key={spot.spot_id} className="card">
              <img 
                src={spot.image_url ? `http://localhost:5000/uploads/${spot.image_url}` : 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800'} 
                alt={spot.name} 
                className="card-image"
              />
              <div className="card-content">
                <span className="card-tag">{spot.category_name}</span>
                <h3 className="card-title">{spot.name}</h3>
                <div className="card-location">
                  <MapPin size={16} />
                  <span>{spot.city}, {spot.country}</span>
                </div>
                <p className="card-description">{spot.description}</p>
                <div className="card-actions">
                  <Link to={`/edit/${spot.spot_id}`} className="btn btn-outline" style={{ flex: 1 }}>
                    <Edit size={16} /> Edit
                  </Link>
                  <button onClick={() => handleDelete(spot.spot_id)} className="btn btn-danger" style={{ flex: 1 }}>
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredSpots.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-light)' }}>
            <p>No tourist spots found. Try a different search or add a new one!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpotList;
