import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchBrands } from '../utils/api';
import './Home.css';

export default function Home() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadBrands = async () => {
      try {
        const data = await fetchBrands();
        setBrands(data);
      } catch (error) {
        console.error('Error loading brands:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBrands();
  }, []);

  if (loading) return <div className="loading">Loading brands...</div>;

  return (
    <div className="home">
      <header className="header">
        <h1>Shubham Agency</h1>
        <p>Grocery Shop Catalog</p>
      </header>

      {brands.length === 0 ? (
        <div className="empty-state">
          <p>No brands found. Add one from the admin panel!</p>
        </div>
      ) : (
        <div className="brands-grid">
          {brands.map((brand) => (
            <div
              key={brand._id}
              className="brand-card"
              onClick={() => navigate(`/brand/${brand._id}`)}
            >
              <div className="brand-logo">
                {brand.name.charAt(0).toUpperCase()}
              </div>
              <h2>{brand.name}</h2>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
