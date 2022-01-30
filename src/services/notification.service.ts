export class NotificationService {
  public static async sendWinNotification(dealId: string): Promise<void> {
    // Simulating an async background task
    setTimeout(() => {
      console.log(`[Notification Service] Email sent to sales team: "Congratulations on winning deal ${dealId}!"`);
    }, 1000);
  }

  public static async sendLossNotification(dealId: string): Promise<void> {
    // Simulating an async background task
    setTimeout(() => {
      console.log(`[Notification Service] Email sent to management: "Deal ${dealId} was lost. Retrospective required."`);
    }, 1000);
  }
}
