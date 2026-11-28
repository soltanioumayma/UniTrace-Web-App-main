import { EVENTS } from '../../constants/common/events.js';
import { NOTIFICATION_TYPE as N } from '../../constants/notifications/notification.js';

/**
 * Listens to domain events and creates in-app notifications.
 * Currently only REPORT_TREATED (Binôme 4). Matching notifications are sent
 * directly from the correspondence / matching services.
 */
export function registerNotificationListeners({ eventBus, notificationService, logger }) {
  if (!eventBus || !notificationService) {
    throw new Error('registerNotificationListeners(): eventBus and notificationService are required');
  }

  const offs = [
    eventBus.on(EVENTS.REPORT_TREATED, async ({ reporterId, status }) => {
      try {
        if (!reporterId) return;

        const message =
          status === 'treated'
            ? 'Your report has been treated by an administrator.'
            : 'Your report has been reviewed and dismissed by an administrator.';

        await notificationService.notify(reporterId, N.REPORT_TREATED, message);
      } catch (err) {
        logger?.error({ err }, 'Notification listener failed: report.treated');
      }
    }),
  ];

  return () => offs.forEach((off) => off());
}