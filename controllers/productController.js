const Product = require('../models/Product');
const upload = require('../middleware/upload');
const sendEmail = require('../Middleware/emailsender');


// Create a new product
exports.createProduct = async (req, res) => {
try {

    // check if all required fields are provided
    if (!req.body.name  || !req.body.size || !req.body.description || !req.body.price || !req.body.quantity || !req.body.category) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }
    const { name, size, description, price, quantity, color, category } = req.body;    
    const product = new Product({ name, size, description, price, quantity, color, category });
    await product.save();
    res.status(201).json({ message: 'Product created successfully', product });
} catch (error) {
    res.status(500).json({ message: 'Error creating product', error: error.message });
}
};

//create a product with image upload
exports.createProductWithImage = async (req, res) => {
    try {
        upload.single('image')(req, res, async (err) => {
            if (err) {
                return res.status(400).json({ message: 'Error uploading image', error: err.message });
            }

            if (!req.file) {
                return res.status(400).json({ message: 'Please upload an image' });
            }

            const { name, size, description, price, quantity, color, category } = req.body;
            const image = req.file.path; // or req.file.filename, depending on your multer setup

            const product = new Product({ name, image, size, description, price, quantity, color, category });
            await product.save();

            //otp
            const otp = Math.floor(100000 + Math.random() * 900000); // generate a 6-digit OTP

            // send email notification to admin that a new product has been created
            const emailSubject = 'New Product Created';
            const emailText = `A new product has been created:\n\nName: ${name}\nSize: ${size}\nDescription: ${description}\nPrice: ${price}\nQuantity: ${quantity}\nColor: ${color}\nCategory: ${category}`;
            await sendEmail('joshuaezemihediwa@gmail.com', emailSubject, emailText);  

            res.status(201).json({ message: 'Product created successfully', product });
        });
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error: error.message });
    }
};
   

//update a product
exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const allowedFields = ['name', 'size', 'description', 'price', 'quantity', 'color', 'category'];

        const updates = {};
        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const product = await Product.findByIdAndUpdate(
            id,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product updated successfully', product });
    } catch (error) {
        res.status(500).json({ message: 'Error updating product', error: error.message });
    }
};

exports.getProductsById = async (req, res) => {
   try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product){
        return res.status(404).json({ message: 'Product not found' });  
    }


    res.status(200).json({ message: 'Product retrieved successfully', product });

} catch (error) {
    res.status(500).json({ message: 'Error retrieving product', error: error.message });
}
}

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({ message: 'Products retrieved successfully', products });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving products', error: error.message });
    }
}