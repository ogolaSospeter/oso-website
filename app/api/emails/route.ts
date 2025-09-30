import type { NextApiRequest, NextApiResponse } from 'next';
import { EmailTemplates } from '@/lib/email/templates';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const { name, to, type } = req.body;

    let template;
    switch (type) {
      case 'applicationReceived':
        template = EmailTemplates.applicationReceived(name);
        break;
      case 'reviewPassed':
        template = EmailTemplates.reviewPassed(name);
        break;
      case 'rejection':
        template = EmailTemplates.rejection(name);
        break;
      case 'congratulation':
        template = EmailTemplates.congratulation(name);
        break;
      default:
        return res.status(400).json({ error: 'Invalid email type' });
    }

    const { data, error } = await resend.emails.send({
      from: 'ososoftnovasolutions@gmail.com <onboarding@resend.dev>',
      to: [to],
      subject: template.subject,
      html: template.html,
    });

    if (error) return res.status(400).json({ error });

    res.status(200).json({ data });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
