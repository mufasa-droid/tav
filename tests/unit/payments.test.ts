import { describe, it } from 'node:test';
import assert from 'node:assert';
import crypto from 'crypto';

describe('Paystack Payment & Webhook Security', () => {
  describe('Mock Callback URL Construction', () => {
    it('appends reference and mock_payment cleanly without double question marks', () => {
      const callbackUrl = 'http://localhost:3000/checkout/success';
      const reference = 'tav_11111111_1700000000';

      const url = new URL(callbackUrl);
      url.searchParams.set('reference', reference);
      url.searchParams.set('mock_payment', 'true');

      const result = url.toString();
      assert.strictEqual(
        result,
        'http://localhost:3000/checkout/success?reference=tav_11111111_1700000000&mock_payment=true'
      );
      assert.strictEqual(result.split('?').length - 1, 1);
    });
  });

  describe('Constant-Time HMAC-SHA512 Signature Verification', () => {
    function verifySignature(rawBody: string, signature: string, secret: string): boolean {
      if (!secret || !signature) return false;
      const hash = crypto.createHmac('sha512', secret).update(rawBody).digest('hex');
      try {
        return crypto.timingSafeEqual(Buffer.from(hash, 'utf8'), Buffer.from(signature, 'utf8'));
      } catch {
        return false;
      }
    }

    it('accepts valid HMAC-SHA512 Paystack signature', () => {
      const secret = 'sk_test_paystack_secret_key';
      const body = JSON.stringify({ event: 'charge.success', data: { reference: 'tav_ref_123' } });
      const sig = crypto.createHmac('sha512', secret).update(body).digest('hex');

      assert.strictEqual(verifySignature(body, sig, secret), true);
    });

    it('rejects tampered payload, empty signature, or mismatched length', () => {
      const secret = 'sk_test_paystack_secret_key';
      const body = JSON.stringify({ event: 'charge.success', data: { reference: 'tav_ref_123' } });
      const sig = crypto.createHmac('sha512', secret).update(body).digest('hex');

      const tamperedBody = JSON.stringify({
        event: 'charge.success',
        data: { reference: 'tav_ref_123', amount: 1 },
      });

      assert.strictEqual(verifySignature(tamperedBody, sig, secret), false);
      assert.strictEqual(verifySignature(body, '', secret), false);
      assert.strictEqual(verifySignature(body, 'short-sig', secret), false);
    });
  });

  describe('Amount & Currency Integrity Verification', () => {
    function validateTransactionIntegrity(
      expectedAmount: number,
      expectedCurrency: string,
      paidAmount: number,
      paidCurrency: string
    ): boolean {
      return paidAmount >= expectedAmount && paidCurrency === expectedCurrency;
    }

    it('accepts exact or greater amount in matching currency', () => {
      assert.strictEqual(validateTransactionIntegrity(2500000, 'NGN', 2500000, 'NGN'), true);
    });

    it('rejects underpaid transactions or currency mismatches', () => {
      assert.strictEqual(validateTransactionIntegrity(2500000, 'NGN', 100000, 'NGN'), false);
      assert.strictEqual(validateTransactionIntegrity(2500000, 'NGN', 2500000, 'USD'), false);
    });
  });
});
