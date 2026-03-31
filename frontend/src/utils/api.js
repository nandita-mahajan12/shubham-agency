const API_BASE_URL = 'http://localhost:5002/api';

export const fetchBrands = async () => {
  const response = await fetch(`${API_BASE_URL}/brands`);
  if (!response.ok) throw new Error('Failed to fetch brands');
  return response.json();
};

export const fetchProducts = async (brandId) => {
  const response = await fetch(`${API_BASE_URL}/products/${brandId}`);
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
};

export const createBrandWithProduct = async (brandName, productName, packs, password) => {
  const response = await fetch(`${API_BASE_URL}/brands/full`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-shop-password': password,
    },
    body: JSON.stringify({
      brandName,
      productName,
      packs,
    }),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create brand');
  }
  return response.json();
};

export const createProduct = async (brandId, productName, packs, password) => {
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-shop-password': password,
    },
    body: JSON.stringify({
      brandId,
      productName,
      packs,
    }),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create product');
  }
  return response.json();
};

export const deleteProduct = async (productId, password) => {
  const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
    method: 'DELETE',
    headers: {
      'x-shop-password': password,
    },
  });
  if (!response.ok) throw new Error('Failed to delete product');
  return response.json();
};

export const updateProductPacks = async (productId, packs, action, password) => {
  const response = await fetch(`${API_BASE_URL}/products/${productId}/packs`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'x-shop-password': password,
    },
    body: JSON.stringify({
      packs,
      action,
    }),
  });
  if (!response.ok) throw new Error('Failed to update packs');
  return response.json();
};
