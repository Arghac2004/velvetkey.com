import express from 'express';
import {
  getAdminStats,
  getAdminProperties,
  updatePropertyStatus,
  getAdminUsers,
  toggleUserActiveStatus,
} from '../controllers/admin.controller.js';
import { protect, authorizeRoles } from '../middlewares/auth.middleware.js';

const router = express.Router();

// All admin routes strictly require authenticated Admin role
router.use(protect, authorizeRoles('admin'));

// Platform KPIs
router.get('/stats', getAdminStats);

// Property Approvals & Management
router.get('/properties', getAdminProperties);
router.patch('/properties/:id/status', updatePropertyStatus);

// Users & Hosts Management
router.get('/users', getAdminUsers);
router.patch('/users/:id/status', toggleUserActiveStatus);

export default router;
