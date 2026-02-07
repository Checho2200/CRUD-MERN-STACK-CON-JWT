const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect } = require('../middlewares/auth');
const { authorize } = require('../middlewares/authorize');

// Todas las rutas requieren autenticación
router.use(protect);

// Rutas accesibles para cualquier usuario autenticado
router.get('/', getProducts);
router.get('/:id', getProduct);

// Rutas solo para administradores
router.post('/', authorize('admin'), createProduct);
router.put('/:id', authorize('admin'), updateProduct);
router.delete('/:id', authorize('admin'), deleteProduct);

module.exports = router;
