import * as crypto from 'crypto';

export interface CreateRazorpayOrderInput {
  amountPaise: number;
  receipt: string;
  notes?: Record<string, string>;
}

export class RazorpayProvider {
  private getAuthHeader(): string | null {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) return null;
    return `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`;
  }

  async createOrder(input: CreateRazorpayOrderInput) {
    const auth = this.getAuthHeader();
    if (!auth) {
      return {
        id: `order_test_${Date.now()}`,
        amount: input.amountPaise,
        currency: 'INR',
        receipt: input.receipt,
        status: 'created',
        testMode: true,
      };
    }

    const res = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: auth,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: input.amountPaise,
        currency: 'INR',
        receipt: input.receipt,
        notes: input.notes || {},
      }),
    });
    return res.json();
  }

  verifyWebhookSignature(rawBody: string, signature: string): boolean {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!secret || !signature) return false;
    const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(signature, 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }

  async refundPayment(paymentId: string, amountPaise?: number) {
    const auth = this.getAuthHeader();
    if (!auth) return { id: `rfnd_test_${Date.now()}`, status: 'processed', testMode: true };

    const res = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}/refund`, {
      method: 'POST',
      headers: {
        Authorization: auth,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(amountPaise ? { amount: amountPaise } : {}),
    });
    return res.json();
  }
}
