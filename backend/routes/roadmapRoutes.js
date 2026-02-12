import express from 'express';
import {
  getRoadmap,
  createRoadmap,
  updateRoadmap,
  deleteRoadmap,
} from '../controllers/roadmapController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public route (frontend Roadmap button)
router.get('/', getRoadmap);

// Admin routes (add/update/delete)
router.post('/', protect, admin, createRoadmap);
router.put('/:id', protect, admin, updateRoadmap);
router.delete('/:id', protect, admin, deleteRoadmap);

export default router;
