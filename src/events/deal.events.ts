import { eventEmitter } from './eventEmitter';
import { NotificationService } from '../services/notification.service';
import { DealService } from '../services/deal.service';

export enum DealEvent {
  DEAL_WON = 'DEAL_WON',
  DEAL_LOST = 'DEAL_LOST',
  DEAL_CREATED = 'DEAL_CREATED',
}

export function registerDealEvents() {
  eventEmitter.on(DealEvent.DEAL_WON, (payload) => {
    console.log(`[Event Received] Deal ${payload.dealId} WON! Triggering background jobs...`);
    NotificationService.sendWinNotification(payload.dealId);
    // Other background tasks like commission calculation, invoice generation could be triggered here
  });

  eventEmitter.on(DealEvent.DEAL_LOST, (payload) => {
    console.log(`[Event Received] Deal ${payload.dealId} LOST. Informing sales manager...`);
    NotificationService.sendLossNotification(payload.dealId);
  });
  
  eventEmitter.on(DealEvent.DEAL_CREATED, (payload) => {
    console.log(`[Event Received] Deal ${payload.dealId} CREATED. Analyzing data...`);
  });
}
