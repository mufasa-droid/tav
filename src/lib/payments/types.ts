export interface InitializePaymentParams {
  email: string;
  amount: number; // In minor units (e.g. kobo)
  currency?: string;
  reference: string;
  callbackUrl: string;
  metadata?: Record<string, unknown>;
}

export interface InitializePaymentResult {
  authorizationUrl: string;
  accessCode: string;
  reference: string;
}

export interface VerifyTransactionResult {
  isSuccessful: boolean;
  reference: string;
  amount: number;
  currency: string;
  customerEmail: string;
  paidAt?: string;
  metadata?: Record<string, unknown>;
}

export interface PaymentProviderAdapter {
  name: string;
  initializePayment(params: InitializePaymentParams): Promise<InitializePaymentResult>;
  verifyTransaction(reference: string): Promise<VerifyTransactionResult>;
  verifyWebhookSignature(rawBody: string, signature: string): boolean;
}
