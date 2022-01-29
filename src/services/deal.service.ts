import { Deal } from '../models/deal';
import { eventEmitter } from '../events/eventEmitter';
import { DealEvent } from '../events/deal.events';
import { AppError } from '../utils/AppError';
import { randomUUID } from 'crypto';

export class DealService {
  private static deals: Map<string, Deal> = new Map();

  public static async createDeal(dealData: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>): Promise<Deal> {
    const newDeal: Deal = {
      ...dealData,
      id: randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.deals.set(newDeal.id, newDeal);
    
    // Fire event
    eventEmitter.emit(DealEvent.DEAL_CREATED, { dealId: newDeal.id });
    
    return newDeal;
  }

  public static async getDealById(dealId: string): Promise<Deal> {
    const deal = this.deals.get(dealId);
    if (!deal) {
      throw new AppError(`Deal with id ${dealId} not found`, 404);
    }
    return deal;
  }

  public static async getAllDeals(): Promise<Deal[]> {
    return Array.from(this.deals.values());
  }

  public static async updateDealStatus(dealId: string, status: 'OPEN' | 'WON' | 'LOST'): Promise<Deal> {
    const deal = await this.getDealById(dealId);
    
    if (deal.status === status) {
      throw new AppError(`Deal is already marked as ${status}`, 400);
    }

    deal.status = status;
    deal.updatedAt = new Date();
    this.deals.set(dealId, deal);

    if (status === 'WON') {
      eventEmitter.emit(DealEvent.DEAL_WON, { dealId: deal.id });
    } else if (status === 'LOST') {
      eventEmitter.emit(DealEvent.DEAL_LOST, { dealId: deal.id });
    }

    return deal;
  }
}
