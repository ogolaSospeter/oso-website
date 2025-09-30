export const EmailTemplates = {
    applicationReceived: (name: string) => ({
      subject: 'Thanks for applying!',
      html: `
        <p>Hi ${name},</p>
        <p>We’ve received your application. Our team will review it and get back to you shortly.</p>
        <p>Regards,<br />Team</p>
        <br />
        
        <br />
        <img src="/logo.png" alt="Company Logo" width="100" height="100" />
        <p><strong >Customer Satisfaction</strong> and <em> Upholding the Best of Standards</em> is our top priority.</p>

      `,
    }),
  
    reviewPassed: (name: string) => ({
      subject: 'Next Steps: Technical Assessment',
      html: `
        <p>Hi ${name},</p>
        <p>Congratulations! You've passed our review. Please complete the following technical assessment to proceed.</p>
        <p>Best of luck!<br />Team</p>
        <br />
        
        <br />
        <img src="/logo.png" alt="Company Logo" width="100" height="100" />
        <p><strong >Customer Satisfaction</strong> and <em> Upholding the Best of Standards</em> is our top priority.</p>

      `,
    }),
  
    rejection: (name: string) => ({
      subject: 'Application Update',
      html: `
        <p>Hi ${name},</p>
        <p>Thank you for your interest. Unfortunately, we won't be moving forward with your application.</p>
        <p>We wish you the best in your future endeavors.</p>
        <p>Best of luck!<br />Team</p>
        <br />
        <br />
        <img src="/logo.png" alt="Company Logo" width="100" height="100" />
        <p><strong >Customer Satisfaction</strong> and <em> Upholding the Best of Standards</em> is our top priority.</p>

      `,
    }),
  
    congratulation: (name: string) => ({
      subject: 'You’re In! 🎉',
      html: `
        <p>Hi ${name},</p>
        <p>We're thrilled to welcome you! You’ve passed all stages and are now officially accepted.</p>
        <p>We’ll follow up with onboarding details soon.</p>
        <p>Best of luck!<br />Team</p>
        <br />
        <br />
        <img src="/logo.png" alt="Company Logo" width="100" height="100" />
        <link href="mailto:ososoftnovasolutions@gmail.com" rel="nofollow" target="_blank" class="mailto" title="ososoftnovasolutions@gmail.com" style="text-decoration: none; color: #000000; font-weight: 400; font-size: 14px; line-height: 1.6; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; text-align: left; display: inline-block; padding: 0; margin: 0; border: 0; vertical-align: middle; font-style: normal; font-variant: normal; text-transform: none;
        <p><strong >Customer Satisfaction</strong> and <em> Upholding the Best of Standards</em> is our top priority.</p>
      `,
    }),
  };
  