export interface SendEmailParams {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

export interface EmailAdapter {
  send(params: SendEmailParams): Promise<{ success: boolean; messageId?: string }>;
}

export class ResendEmailAdapter implements EmailAdapter {
  private apiKey: string;
  private from: string;

  constructor() {
    this.apiKey = process.env.RESEND_API_KEY || '';
    this.from = process.env.EMAIL_FROM_ADDRESS || 'TAV Language Hub <noreply@tavlanguagehub.com>';
  }

  async send(params: SendEmailParams) {
    if (!this.apiKey || this.apiKey.includes('xxxx')) {
      console.log(`[Email Adapter Mock] Sending email to ${params.to} with subject "${params.subject}"`);
      return { success: true, messageId: `mock_${Date.now()}` };
    }

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: this.from,
          to: [params.to],
          subject: params.subject,
          text: params.text,
          html: params.html,
        }),
      });

      if (!response.ok) {
        throw new Error(`Email sending failed with status ${response.status}`);
      }

      const data = await response.json();
      return { success: true, messageId: data.id };
    } catch (error) {
      console.error('Failed to send email:', error);
      return { success: false };
    }
  }
}

export const emailAdapter = new ResendEmailAdapter();
