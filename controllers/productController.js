const Product = require('../models/Product');

// Create a new product
exports.createProduct = async (req, res) => {
try {

    // check if all required fields are provided
    if (!req.body.name || !req.body.size || !req.body.description || !req.body.price || !req.body.quantity || !req.body.category) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }
    const { name, size, description, price, quantity, color, category } = req.body;    
    const product = new Product({ name, size, description, price, quantity, category });
    await product.save();
    res.status(201).json({ message: 'Product created successfully', product });
} catch (error) {
    res.status(500).json({ message: 'Error creating product', error: error.message });
}
};

//update a product

exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, size, description, price, quantity, color, category } = req.body;
        const product = await Product.findByIdAndUpdate(id, { name, size, description, price, quantity, color, category }, { new: true });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        } 
        res.status(200).json({ message: 'Product updated successfully', product });
    } catch (error) {
        res.status(500).json({ message: 'Error updating product', error: error.message });
    }
};