import express from 'express';
import nodemailer from 'nodemailer';

const router = express.Router();

// POST /api/contact
router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }

  try {
    // Check if SMTP credentials are provided and not placeholders
    const hasSMTP = process.env.SMTP_HOST && 
                    process.env.SMTP_USER && 
                    process.env.SMTP_PASS && 
                    !process.env.SMTP_PASS.includes('****');

    let transporter;
    let usingEthereal = false;

    if (!hasSMTP) {
      console.warn('SMTP config missing or invalid (placeholder detected): using Ethereal test account.');
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
      usingEthereal = true;
    } else {
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
        secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    }

    const mailOptions = {
      from: `"Smart Resume Contact" <${process.env.SMTP_USER || 'no-reply@smartresume.com'}>`, // Send from the app itself
      to: process.env.CONTACT_TO || 'resumepro012@gmail.com', // Send to the admin (YOU)
      replyTo: email, // When you click "Reply", it goes to the user
      subject: `New Message from ${name} - Smart Resume Builder`,
      text: `You have received a new message from your website contact form.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4F46E5;">New Contact Message</h2>
          <p>You have received a new inquiry from your website.</p>
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; border: 1px solid #e5e7eb;">
            <p style="margin: 0 0 10px 0;"><strong>👤 Name:</strong> ${name}</p>
            <p style="margin: 0 0 10px 0;"><strong>📧 Email:</strong> ${email}</p>
            <p style="margin: 0 0 10px 0;"><strong>💬 Message:</strong></p>
            <div style="background-color: white; padding: 15px; border-radius: 4px; border: 1px solid #e5e7eb;">
              ${message.replace(/\n/g, '<br/>')}
            </div>
          </div>
          <p style="color: #6b7280; font-size: 12px; margin-top: 20px;">
            This email was sent from the Smart Resume Builder contact form.
            Click "Reply" to respond directly to ${name}.
          </p>
        </div>
      `,
    };

    // send mail (or via Ethereal)
    const info = await transporter.sendMail(mailOptions);

    if (usingEthereal) {
      const previewUrl = nodemailer.getTestMessageUrl(info);
      console.log('Contact mail sent via Ethereal. Preview URL:', previewUrl);
      return res.json({ success: true, previewUrl });
    }

    console.log('Contact mail sent:', info.messageId);
    return res.json({ success: true });
  } catch (err) {
    console.error('Error sending contact email:', err);
    return res.status(500).json({ error: 'Failed to send message.' });
  }
});

// POST /api/contact/test  - Send a test email to verify SMTP configuration
router.post('/test', async (req, res) => {
  const to = process.env.CONTACT_TO || 'resumepro012@gmail.com';
  try {
    const missingSMTP = !process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS;
    let transporter;
    let usingEthereal = false;

    if (missingSMTP) {
      console.warn('SMTP config missing: creating Ethereal test account for test email.');
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
      usingEthereal = true;
    } else {
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    }

    const info = await transporter.sendMail({
      from: process.env.SMTP_USER || `no-reply@${req.hostname}`,
      to,
      subject: 'Test email from ResumePro',
      text: 'This is a test email to verify SMTP configuration.',
      html: '<p>This is a <strong>test email</strong> to verify SMTP configuration.</p>',
    });

    if (usingEthereal) {
      const previewUrl = nodemailer.getTestMessageUrl(info);
      console.log('Test mail (Ethereal) preview:', previewUrl);
      return res.json({ success: true, previewUrl });
    }

    console.log('Test mail sent:', info.messageId);
    return res.json({ success: true, messageId: info.messageId });
  } catch (err) {
    console.error('Error sending test email:', err);
    return res.status(500).json({ error: 'Failed to send test email.', details: err.message });
  }
});

export default router;
