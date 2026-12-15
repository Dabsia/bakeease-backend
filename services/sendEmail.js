import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// Until a domain is verified in Resend, only onboarding@resend.dev can send,
// and only to the Resend account owner's address.
const DEFAULT_FROM = process.env.RESEND_FROM || 'onboarding@resend.dev';

export const sendEmail = async ({ to, subject, html, from, replyTo }) => {
  const { data, error } = await resend.emails.send({
    from: from || DEFAULT_FROM,
    to: to || process.env.ADMIN_EMAIL || 'tiarasbreadhub@gmail.com',
    subject,
    html,
    ...(replyTo && { replyTo }),
  });

  if (error) {
    console.error('❌ Resend failed:', error);
    throw new Error(`Failed to send email: ${error.message}`);
  }

  return data;
};
