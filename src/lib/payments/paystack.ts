import crypto from 'crypto';
import type {
  InitializePaymentParams,
  InitializePaymentResult,
  PaymentProviderAdapter,
  VerifyTransactionResult,
} from './types';

/**
 * Paystack Payment Gateway Adapter
 * Handles payment initialization, reference verification, and HMAC-SHA512 webhook signature checks.
 */
export class PaystackAdapter implements PaymentProviderAdapter {
  name = 'paystack';
  private secretKey: string;
  private webhookSecret: string;

  constructor() {
    this.secretKey = process.env.PAYSTACK_SECRET_KEY || '';
    this.webhookSecret = process.env.PAYSTACK_WEBHOOK_SECRET || this.secretKey;
  }

  async initializePayment(params: InitializePaymentParams): Promise<InitializePaymentResult> {
    if (!this.secretKey || this.secretKey.includes('xxxx')) {
      // In dev/demo mode without live API key, safely append query params to callbackUrl
      const url = new URL(params.callbackUrl);
      url.searchParams.set('reference', params.reference);
      url.searchParams.set('mock_payment', 'true');

      return {
        authorizationUrl: url.toString(),
        accessCode: `mock_code_${Date.now()}`,
        reference: params.reference,
      };
    }

    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: params.email,
        amount: params.amount,
        currency: params.currency || 'NGN',
        reference: params.reference,
        callback_url: params.callbackUrl,
        metadata: params.metadata,
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(`Paystack initialization failed: ${err.message || response.statusText}`);
    }

    const data = await response.json();
    return {
      authorizationUrl: data.data.authorization_url,
      accessCode: data.data.access_code,
      reference: data.data.reference,
    };
  }

  async verifyTransaction(reference: string): Promise<VerifyTransactionResult> {
    if (!this.secretKey || this.secretKey.includes('xxxx')) {
      // In dev/mock mode
      return {
        isSuccessful: true,
        reference,
        amount: 2500000,
        currency: 'NGN',
        customerEmail: 'demo-student@example.com',
        paidAt: new Date().toISOString(),
      };
    }

    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${this.secretKey}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Paystack verification failed: ${response.statusText}`);
    }

    const data = await response.json();
    const isSuccessful = data.data.status === 'success';

    return {
      isSuccessful,
      reference: data.data.reference,
      amount: data.data.amount,
      currency: data.data.currency,
      customerEmail: data.data.customer?.email,
      paidAt: data.data.paid_at,
      metadata: data.data.metadata,
    };
  }

  verifyWebhookSignature(rawBody: string, signature: string): boolean {
    if (!this.webhookSecret || !signature) {
      return false;
    }
    const hash = crypto
      .createHmac('sha512', this.webhookSecret)
      .update(rawBody)
      .digest('hex');

    try {
      return crypto.timingSafeEqual(Buffer.from(hash, 'utf8'), Buffer.from(signature, 'utf8'));
    } catch {
      return false;
    }
  }
}

export const paystack = new PaystackAdapter();
