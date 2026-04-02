const products = require('../models/product');
const { protect } = require('../middleware/authMiddleware');

// create a new product
const createProduct = async (req, res) => {
    try {
        const { name, price, description, category, stock, brand,rating,numReviews } = req.body; 
        const newProduct = new products({
            name,
            price,
            description,
            category,
            stock,
            brand,
            rating,
            numReviews
        });
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({ message: "Failed to create product", error: error.message });
    }   
}

// get all products
const getAllProducts = async (req, res) => {
    try {
        const allProducts = await products.find();
        res.status(200).json(allProducts);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch products", error: error.message });
    }
}

// get a single product by ID
const getProductById = async (req, res) => {
    try {
        const product = await products.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch product", error: error.message });
    }
}

// update a product by ID
const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await products.findByIdAndUpdate(req.params.id, req.body ,{ new: true });
        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({ message: "Failed to update product", error: error.message });
    }
}

// delete a product by ID
const deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await products.findByIdAndDelete(req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete product", error: error.message });
    }
}  

// search products by name or category or brand or price range or rating or stock availability
const searchProducts = async (req, res) => {
    try {
        const {
            name,
            category,
            brand,
            minPrice,
            maxPrice,
            minRating,
            maxRating,
            inStock,
            sortBy,
            sort
        } = req.query;

        const filter = {};

        // Name
        if (name) {
            filter.name = { $regex: name, $options: 'i' };
        }

        // Category
        if (category) {
            filter.category = { $regex: category, $options: 'i' };
        }

        //Brand
        if (brand) {
            filter.brand = { $regex: brand, $options: 'i' };
        }

        // Price
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        // Rating
        if (minRating || maxRating) {
            filter.rating = {};
            if (minRating) filter.rating.$gte = Number(minRating);
            if (maxRating) filter.rating.$lte = Number(maxRating);
        }

        // Stock
        if (inStock === 'true') {
            filter.stock = { $gt: 0 };
        } else if (inStock === 'false') {
            filter.stock = 0;
        }

        // Build query
        let query = products.find(filter);

        // Sorting logic
        if (sortBy) {
            let sortOrder = sort === 'low' ? 1 : -1;
            query = query.sort({ [sortBy]: sortOrder });
        }

        // Execute
        const result = await query;

        res.status(200).json(result);

    } catch (error) {
        res.status(500).json({
            message: "Failed to search products",
            error: error.message
        });
    }
};


module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProducts,
};
