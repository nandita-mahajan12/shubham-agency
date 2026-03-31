import React, { useEffect, useState } from 'react';
import { fetchBrands, createBrandWithProduct, createProduct, deleteProduct, updateProductPacks } from '../utils/api';
import './Admin.css';

export default function Admin() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedBrandId, setSelectedBrandId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Form states
  const [newBrandForm, setNewBrandForm] = useState({
    brandName: '',
    productName: '',
    packs: '',
  });

  const [newProductForm, setNewProductForm] = useState({
    productName: '',
    packs: '',
  });

  const [updatePacksForm, setUpdatePacksForm] = useState({
    productId: '',
    packs: '',
    action: 'add',
  });

  const handleLogin = () => {
    if (password.trim()) {
      setIsAuthenticated(true);
      setError('');
      loadBrands();
    } else {
      setError('Please enter a password');
    }
  };

  const loadBrands = async () => {
    try {
      const data = await fetchBrands();
      setBrands(data);
      if (data.length > 0 && !selectedBrandId) {
        setSelectedBrandId(data[0]._id);
      }
    } catch (err) {
      setError('Failed to load brands');
    }
  };

  const handleBrandChange = (e) => {
    setSelectedBrandId(e.target.value);
  };

  const handleCreateBrand = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const packs = newBrandForm.packs
        .split(',')
        .map((p) => p.trim())
        .filter((p) => p);

      await createBrandWithProduct(
        newBrandForm.brandName,
        newBrandForm.productName,
        packs,
        password
      );

      setMessage('Brand and product created successfully!');
      setNewBrandForm({ brandName: '', productName: '', packs: '' });
      loadBrands();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!selectedBrandId) {
      setError('Please select a brand');
      return;
    }

    try {
      const packs = newProductForm.packs
        .split(',')
        .map((p) => p.trim())
        .filter((p) => p);

      await createProduct(selectedBrandId, newProductForm.productName, packs, password);

      setMessage('Product added successfully!');
      setNewProductForm({ productName: '', packs: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      await deleteProduct(productId, password);
      setMessage('Product deleted successfully!');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdatePacks = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const packs = updatePacksForm.packs
        .split(',')
        .map((p) => p.trim())
        .filter((p) => p);

      await updateProductPacks(
        updatePacksForm.productId,
        packs,
        updatePacksForm.action,
        password
      );

      setMessage('Packs updated successfully!');
      setUpdatePacksForm({ productId: '', packs: '', action: 'add' });
    } catch (err) {
      setError(err.message);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="login-card">
          <h1>Admin Panel</h1>
          <input
            type="password"
            placeholder="Enter shop password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
          />
          <button onClick={handleLogin}>Login</button>
          {error && <p className="error">{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <h1>Admin Panel - Shubham Agency</h1>
        <button onClick={() => setIsAuthenticated(false)} className="logout-btn">
          Logout
        </button>
      </header>

      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}

      <div className="admin-grid">
        {/* Section 1: Create Brand with Product */}
        <section className="admin-section">
          <h2>Create New Brand</h2>
          <form onSubmit={handleCreateBrand}>
            <input
              type="text"
              placeholder="Brand name (e.g., Everest)"
              value={newBrandForm.brandName}
              onChange={(e) =>
                setNewBrandForm({ ...newBrandForm, brandName: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Product name (e.g., Chola Masala)"
              value={newBrandForm.productName}
              onChange={(e) =>
                setNewBrandForm({ ...newBrandForm, productName: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Pack sizes (e.g., 50g, 100g, 200g)"
              value={newBrandForm.packs}
              onChange={(e) =>
                setNewBrandForm({ ...newBrandForm, packs: e.target.value })
              }
            />
            <button type="submit">Create Brand & Product</button>
          </form>
        </section>

        {/* Section 2: Add Product to Existing Brand */}
        <section className="admin-section">
          <h2>Add Product to Brand</h2>
          <form onSubmit={handleAddProduct}>
            <select
              value={selectedBrandId}
              onChange={handleBrandChange}
              required
            >
              <option value="">Select a brand</option>
              {brands.map((brand) => (
                <option key={brand._id} value={brand._id}>
                  {brand.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Product name"
              value={newProductForm.productName}
              onChange={(e) =>
                setNewProductForm({ ...newProductForm, productName: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Pack sizes (e.g., 50g, 100g)"
              value={newProductForm.packs}
              onChange={(e) =>
                setNewProductForm({ ...newProductForm, packs: e.target.value })
              }
            />
            <button type="submit">Add Product</button>
          </form>
        </section>

        {/* Section 3: Manage Pack Sizes */}
        <section className="admin-section">
          <h2>Manage Pack Sizes</h2>
          <form onSubmit={handleUpdatePacks}>
            <input
              type="text"
              placeholder="Product ID"
              value={updatePacksForm.productId}
              onChange={(e) =>
                setUpdatePacksForm({ ...updatePacksForm, productId: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Pack sizes (comma separated)"
              value={updatePacksForm.packs}
              onChange={(e) =>
                setUpdatePacksForm({ ...updatePacksForm, packs: e.target.value })
              }
              required
            />
            <select
              value={updatePacksForm.action}
              onChange={(e) =>
                setUpdatePacksForm({ ...updatePacksForm, action: e.target.value })
              }
            >
              <option value="add">Add Sizes</option>
              <option value="remove">Remove Sizes</option>
            </select>
            <button type="submit">Update Packs</button>
          </form>
        </section>
      </div>

      {/* Section 4: Quick Delete Product */}
      <section className="admin-section full-width">
        <h2>Delete Product</h2>
        <p>Enter Product ID and click delete:</p>
        <div className="delete-form">
          <input
            type="text"
            placeholder="Product ID"
            id="deleteProductId"
          />
          <button
            onClick={() => {
              const id = document.getElementById('deleteProductId').value;
              if (id) {
                handleDeleteProduct(id);
                document.getElementById('deleteProductId').value = '';
              }
            }}
            className="delete-btn"
          >
            Delete Product
          </button>
        </div>
      </section>
    </div>
  );
}
