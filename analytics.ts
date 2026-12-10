import { logEvent } from 'firebase/analytics';
import { analyticsPromise } from './firebase';

/**
 * Records a conversion event (contact click, booking, CV download...).
 * Shows up in Firebase / Google Analytics under Events.
 */
export const track = (name: string, params?: Record<string, string>) => {
  analyticsPromise
    .then((analytics) => {
      if (analytics) logEvent(analytics, name, params);
    })
    .catch(() => {});
};
