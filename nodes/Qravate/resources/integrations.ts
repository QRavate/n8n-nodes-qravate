/**
 * Base URL of the QRavate integrations API (Products space: GS1 products, their links, e-labels), derived from the
 * credential's API URL. Open to every plan with an API key; the QR code operations need the Pro plan.
 */
export const INTEGRATIONS_BASE_URL = '={{ $credentials.baseUrl.replace("/api/v1", "/api/integrations/v1") }}';

export const unwrap = { postReceive: [{ type: 'rootProperty' as const, properties: { property: 'data' } }] };

export const SITE = 'https://www.qravate.com';
