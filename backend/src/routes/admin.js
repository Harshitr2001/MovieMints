import { Router } from 'express';
import { getAppInfo, getMostRated } from '../controllers/admin.js';
import { requireAdmin } from '../middleware/auth.js';

export const adminRoutes = Router();

adminRoutes.use(requireAdmin);

adminRoutes.get('/app-info', getAppInfo);
adminRoutes.get('/most-rated', getMostRated);
