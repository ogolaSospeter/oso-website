import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(to: string, subject: string, html: string) {
  try {
    const { error } = await resend.emails.send({
      from: 'Team -- ososoftnovasolutions@gmail.com-- <onboarding@resend.dev>',
      to:'skylinersystemdevelopers@gmail.com',
      subject,
      html,
    });

    if (error) throw new Error(error.message);
  } catch (err) {
    console.error('Failed to send email:', err);
    throw err;
  }
}
