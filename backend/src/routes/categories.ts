import express from 'express';
import { getCategories, getCategoryBySlug, createCategory } from '../controllers/categoryController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.get('/', getCategories);
router.get('/:slug', getCategoryBySlug);
router.post('/', authMiddleware, createCategory);

export default router;
