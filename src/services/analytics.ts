/**
 * Analytics and Event Tracking readiness service for PAK Engineering Ltd.
 * Captures key operational events (CTA clicks, Service Finder choices, Quote submissions)
 * without tracking invasive personal identifiers.
 */

export type EventType =
  | 'page_view'
  | 'cta_click'
  | 'service_finder_start'
  | 'service_finder_complete'
  | 'quote_step_progress'
  | 'quote_request_submitted'
  | 'contact_submitted'
  | 'vessel_3d_interact'
  | 'phone_click'
  | 'email_click'
  | 'whatsapp_click';

export interface EventData {
  event: EventType;
  category?: string;
  label?: string;
  vesselType?: string;
  serviceCategory?: string;
  path?: string;
  timestamp?: string;
}

export const trackEvent = (data: EventData): void => {
  const eventPayload = {
    ...data,
    path: data.path || (typeof window !== 'undefined' ? window.location.pathname : ''),
    timestamp: new Date().toISOString(),
  };

  // Log to browser console in development mode
  if (import.meta.env.DEV) {
    console.log('[PAK Analytics Event]:', eventPayload);
  }

  // Push to window.dataLayer if Google Tag Manager or Google Analytics is attached
  if (typeof window !== 'undefined' && (window as any).dataLayer) {
    (window as any).dataLayer.push(eventPayload);
  }
};
