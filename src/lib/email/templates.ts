function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface EnrolmentEmailParams {
  studentName?: string;
  courseTitle: string;
  dashboardUrl: string;
  reference: string;
  amountFormatted?: string;
}

/**
 * Generates branded HTML and plain-text confirmation email for TAV Language Hub enrolments.
 */
export function buildEnrolmentConfirmationEmail(params: EnrolmentEmailParams): {
  subject: string;
  text: string;
  html: string;
} {
  const safeName = escapeHtml(params.studentName || 'Learner');
  const safeTitle = escapeHtml(params.courseTitle);
  const safeReference = escapeHtml(params.reference);
  const safeUrl = escapeHtml(params.dashboardUrl);
  const safeAmount = params.amountFormatted ? escapeHtml(params.amountFormatted) : null;

  const subject = `Welcome to TAV Language Hub — ${params.courseTitle} Enrolment Confirmed`;

  const text = [
    `Ẹ n lẹ́ o, ${params.studentName || 'Learner'}!`,
    '',
    `Your enrolment in "${params.courseTitle}" has been confirmed.`,
    `Payment Reference: ${params.reference}`,
    params.amountFormatted ? `Amount Paid: ${params.amountFormatted}` : '',
    'Access Duration: Perpetual Lifetime Access (no expiry).',
    '',
    `Start learning from your dashboard: ${params.dashboardUrl}`,
    '',
    '— TAV Language Hub',
  ]
    .filter(Boolean)
    .join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F6F0E7;font-family:'DM Sans',Arial,sans-serif;color:#35251F;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F6F0E7;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#FFFFFF;border:1px solid #E8D9C9;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="background-color:#35251F;padding:28px 32px;text-align:left;">
              <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#DCC6AE;font-weight:600;">TAV LANGUAGE HUB</p>
              <h1 style="margin:8px 0 0;font-family:Georgia,serif;font-size:24px;color:#F6F0E7;font-weight:700;">Ẹ kú àbọ̀! Enrolment Confirmed</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#35251F;">
                Ẹ n lẹ́ o, <strong>${safeName}</strong>!
              </p>
              <p style="margin:0 0 24px;font-size:14px;line-height:1.65;color:#82745F;">
                Your payment has been verified and you now have <strong style="color:#35251F;">perpetual lifetime access</strong> to <strong style="color:#35251F;">${safeTitle}</strong>.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F6F0E7;border:1px solid #E8D9C9;border-radius:12px;margin-bottom:24px;">
                <tr>
                  <td style="padding:16px 20px;font-size:13px;">
                    <p style="margin:0 0 6px;color:#82745F;">Reference: <strong style="color:#35251F;font-family:monospace;">${safeReference}</strong></p>
                    ${safeAmount ? `<p style="margin:0 0 6px;color:#82745F;">Amount Paid: <strong style="color:#35251F;">${safeAmount}</strong></p>` : ''}
                    <p style="margin:0;color:#B96549;font-weight:600;">Access: Lifetime (Non-Expiring)</p>
                  </td>
                </tr>
              </table>
              <a href="${safeUrl}" style="display:inline-block;background-color:#B96549;color:#F6F0E7;text-decoration:none;font-size:14px;font-weight:600;padding:12px 24px;border-radius:8px;">
                Open My Learning Dashboard
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;border-top:1px solid #E8D9C9;font-size:11px;color:#82745F;">
              TAV Language Hub • Structured Yorùbá Learning &amp; Cultural Fluency
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}
