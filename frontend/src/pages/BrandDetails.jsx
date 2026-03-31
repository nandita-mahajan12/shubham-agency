import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProducts } from '../utils/api';
import './BrandDetails.css';

export default function BrandDetails() {
  const { brandId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [brandName, setBrandName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts(brandId);
        setProducts(data);
        if (data.length > 0) {
          setBrandName(data[0].brand.name);
        }
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [brandId]);

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="brand-details">
      <div className="back-button">
        <button onClick={() => navigate('/')}>← Back to Brands</button>
      </div>

      <header className="details-header">
        <div className="brand-logo-large">{brandName.charAt(0).toUpperCase()}</div>
        <h1>{brandName}</h1>
      </header>

      {products.length === 0 ? (
        <div className="empty-state">
          <p>No products found for this brand.</p>
        </div>
      ) : (
        <div className="products-list">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              <h3>{product.name}</h3>
              <div className="packs">
                <p className="packs-label">Available sizes:</p>
                {product.packs.length > 0 ? (
                  <div className="pack-sizes">
                    {product.packs.map((pack, index) => (
                      <span key={index} className="pack">
                        {pack}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="no-packs">No sizes available</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
