export const authenticateShop = (req, res, next) => {
  const password = req.headers['x-shop-password'];

  if (!password) {
    return res.status(401).json({ error: 'Shop password is required' });
  }

  if (password !== process.env.SHOP_PASSWORD) {
    return res.status(403).json({ error: 'Invalid shop password' });
  }

  next();
};
