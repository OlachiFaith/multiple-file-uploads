const express = require('express');
const router = express.Router();
const upload = require('../middleware/multer');
const { addProduct, updateProduct, getOne, getAll, deleteProduct } = require('../controllers/productController');

router.post('/add-product', upload.array('images', 3), addProduct);

router.patch('/update-product/:id', upload.array('images',3), updateProduct );

router.get('/product/:id', getOne );

router.get('/product', getAll);

router.delete('/deleteProduct/:id', deleteProduct)

module.exports = router
