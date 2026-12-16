export interface WhatsAppMessagePayload {
  to: string;
  templateName: string;
  variables?: string[];
}

export interface WhatsAppProvider {
  sendTemplate(payload: WhatsAppMessagePayload): Promise<{ sent: boolean; provider: string }>;
}

class MetaCloudWhatsAppProvider implements WhatsAppProvider {
  async sendTemplate(payload: WhatsAppMessagePayload) {
    const token = process.env.META_WA_TOKEN;
    const phoneId = process.env.META_WA_PHONE_ID;
    if (!token || !phoneId) return { sent: false, provider: 'meta' };

    try {
      const res = await fetch(`https://graph.facebook.com/v20.0/${phoneId}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: payload.to,
          type: 'template',
          template: {
            name: payload.templateName,
            language: { code: 'en' },
            components: payload.variables?.length
              ? [{ type: 'body', parameters: payload.variables.map((text) => ({ type: 'text', text })) }]
              : undefined,
          },
        }),
      });
      return { sent: res.ok, provider: 'meta' };
    } catch {
      return { sent: false, provider: 'meta' };
    }
  }
}

class InteraktWhatsAppProvider implements WhatsAppProvider {
  async sendTemplate(payload: WhatsAppMessagePayload) {
    const apiKey = process.env.INTERAKT_API_KEY;
    if (!apiKey) return { sent: false, provider: 'interakt' };

    try {
      const res = await fetch('https://api.interakt.ai/v1/public/message/', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullPhoneNumber: payload.to,
          type: 'Template',
          template: {
            name: payload.templateName,
            languageCode: 'en',
            bodyValues: payload.variables || [],
          },
        }),
      });
      return { sent: res.ok, provider: 'interakt' };
    } catch {
      return { sent: false, provider: 'interakt' };
    }
  }
}

export function createWhatsAppProvider(): WhatsAppProvider {
  const provider = (process.env.WHATSAPP_PROVIDER || 'meta').toLowerCase();
  return provider === 'interakt'
    ? new InteraktWhatsAppProvider()
    : new MetaCloudWhatsAppProvider();
}
