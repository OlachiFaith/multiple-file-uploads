// import model
const { request } = require('http');
const productModel = require('../models/product');
const fs = require('fs');
const { where } = require('sequelize');

exports.addProduct = async (req, res)=> {
    try {
        const {productName, description, price} = req.body;
        console.log('Req File', req.files);

        const imagePaths = req.files.map((img) => img.path);

        const images = []
        const imagePublicIds = [];
        
        const productData = {
            productName,
            description,
            price,
            images: imagePaths,
            imagePublicIds
        };
        const product = await productModel.create(productData);

        res.status(201).json({
            message: 'Product Added Successfully',
            data: product
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.updateProduct = async(req, res) => {
    try {
        const { id } = req.params;
        const { productName, description, price } = req.body;

        const product = await productModel.findByPk(id);
        if (!product) {
            return res.status(404).json({
                message: 'Product Not Found'
            })
        }


        const productData = {
            productName,
            description,
            price

        }
        // Check if a new file is being uploaded
        if (req.files) {
            // Check if the Old Files exists
            product.images.forEach(element => {
                const oldImagePath = fs.existsSync(element);
                if (oldImagePath) {
                    fs.unlinkSync(element)
                }
            });

            productData.images = req.files.map((img) => img.path)
        }

        const updatedProduct = await productModel.update(productData, {
            where: { id }
        });

        // Send a success response
        res.status(200).json({
            message: 'Product updated successfully',
            data: updatedProduct
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getOne = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await productModel.findByPk(id);
        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            })
        }

         res.status(200).json({
                message: 'Product found',
                data: product
         })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getAll = async(req, res) => {
    try {
        const product = await productModel.findAll();

        res.status(200).json({
            message: 'All Products',
            data: product
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.deleteProduct = async(req, res) => {
    try {
        const { id } = req.params;

        const product = await productModel.findByPk(id);
        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            })
        }

        if (req.files) {
            // Check if the Old Files exists
            product.images.forEach(element => {
                const oldImagePath = fs.existsSync(element);
                if (oldImagePath) {
                    fs.unlinkSync(element)
                }
            });

            productData.images = req.files.map((img) => img.path)
        }
        
        const deleteproduct = productModel.destroy({where: {id}});

        res.status(200).json({
            message: 'Products deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
