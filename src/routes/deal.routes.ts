import { Router } from 'express';
import { DealController } from '../controllers/deal.controller';

const router = Router();

router.post('/', DealController.create);
router.get('/', DealController.getAll);
router.get('/:id', DealController.getById);
router.patch('/:id/status', DealController.updateStatus);

export default router;
