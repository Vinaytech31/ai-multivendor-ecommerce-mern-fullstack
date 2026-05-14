import { Response } from 'express';
import Category from '../models/Category';
import { CATEGORIES_DATA } from '../config/constants';
import { AuthRequest } from '../middleware/auth';

export const getCategories = async (req: AuthRequest, res: Response) => {
  try {
    const categories = await Category.find();
    
    if (categories.length === 0) {
      // Seed initial data
      await Category.insertMany(CATEGORIES_DATA);
      const newCategories = await Category.find();
      return res.status(200).json({ success: true, data: newCategories });
    }

    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching categories', error });
  }
};

export const getCategoryBySlug = async (req: AuthRequest, res: Response) => {
  try {
    const { slug } = req.params;
    const category = await Category.findOne({ slug });

    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    res.status(200).json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching category', error });
  }
};

export const createCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { name, slug, icon, image, description, subcategories } = req.body;
    
    const category = new Category({
      name,
      slug,
      icon,
      image,
      description,
      subcategories,
    });

    await category.save();
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating category', error });
  }
};
