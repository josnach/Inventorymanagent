const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'InventoryApp', // specify the folder in Cloudinary where images will be stored
        allowed_formats: ['jpg', 'jpeg', 'png', 'gif'], // specify allowed image formats
        transformation: [{ width: 500, height: 500, crop: 'limit' }], // optional transformation
    },
});

const upload = multer({ storage: storage });

module.exports = upload;