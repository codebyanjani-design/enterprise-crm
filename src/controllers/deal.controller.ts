import { Request, Response, NextFunction } from 'express';
import { DealService } from '../services/deal.service';
import { createDealSchema, updateDealStatusSchema } from '../validators/deal.validator';
import { AppError } from '../utils/AppError';

export class DealController {
  public static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { error, value } = createDealSchema.validate(req.body);
      if (error) {
        throw new AppError(`Validation error: ${error.details.map(x => x.message).join(', ')}`, 400);
      }

      const newDeal = await DealService.createDeal(value);
      res.status(201).json({
        status: 'success',
        data: newDeal,
      });
    } catch (err) {
      next(err);
    }
  }

  public static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const deals = await DealService.getAllDeals();
      res.status(200).json({
        status: 'success',
        results: deals.length,
        data: deals,
      });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const deal = await DealService.getDealById(id);
      res.status(200).json({
        status: 'success',
        data: deal,
      });
    } catch (err) {
      next(err);
    }
  }

  public static async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { error, value } = updateDealStatusSchema.validate(req.body);
      
      if (error) {
        throw new AppError(`Validation error: ${error.details.map(x => x.message).join(', ')}`, 400);
      }

      const updatedDeal = await DealService.updateDealStatus(id, value.status);
      res.status(200).json({
        status: 'success',
        data: updatedDeal,
      });
    } catch (err) {
      next(err);
    }
  }
}
