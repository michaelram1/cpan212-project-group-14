import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listTrips, getTrip, createTrip, updateTrip, deleteTrip } from '../controllers/trips.controller.js';
export const tripsRouter = Router();
tripsRouter.get('/', listTrips);
tripsRouter.get('/:id', getTrip);
tripsRouter.post('/', requireAuth, createTrip);
tripsRouter.patch('/:id', requireAuth, updateTrip);
tripsRouter.delete('/:id', requireAuth, deleteTrip);
