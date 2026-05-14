import { Response } from 'express';
import Product from '../models/Product';
import { AuthRequest } from '../middleware/auth';

export const getProducts = async (req: AuthRequest, res: Response) => {
  try {
    const { category, subcategory, page = 1, limit = 12 } = req.query;
    
    let filter: any = {};
    if (category) filter.category = category;
    if (subcategory) filter.subcategory = subcategory;

    const skip = ((Number(page) - 1) * Number(limit));
    const products = await Product.find(filter)
      .skip(skip)
      .limit(Number(limit))
      .populate('category');

    const total = await Product.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching products', error });
  }
};

export const getProductById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate('category');

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching product', error });
  }
};

export const createProduct = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, price, originalPrice, category, subcategory, image, stock, badge } = req.body;

    const product = new Product({
      title,
      description,
      price,
      originalPrice,
      category,
      subcategory,
      image,
      stock,
      badge,
    });

    await product.save();
    await product.populate('category');
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating product', error });
  }
};

export const getFlashDeals = async (req: AuthRequest, res: Response) => {
  try {
    const products = await Product.find({ isFlashDeal: true }).populate('category');
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching flash deals', error });
  }
};
