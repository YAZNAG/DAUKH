import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

/**
 * Minimal email sender that uses Nodemailer's direct transport.
 * This attempts to deliver the email straight to the recipient's MX server
 * without requiring explicit SMTP credentials. It works on many environments
 * but may be blocked by some destination mail servers. For production, replace
 * the transport with a proper authenticated SMTP (e.g., Gmail, SendGrid).
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  // Parse multipart/form‑data fields (since the client sends FormData)
  // Next.js automatically parses body as a Buffer when using FormData.
  // We'll extract fields manually.
  const form = req.body as any; // fallback, fields present directly when using FormData

  const {
    nom = '',
    email = '',
    sujet = '',
    message = '',
    reference = '',
    province = '',
    commune = '',
    projectNature = '',
    phone = '',
  } = form;

  // Build the email body exactly as you described (French version)
  const emailBody = `Objet : Nouvelle demande de note de renseignements\n\nBonjour,\n\nVeuillez trouver ci-joint ma demande de Note de Renseignements concernant le terrain référencé ci-dessous :\n\t• Référence foncière : ${reference}\n\t• Province : ${province}\n\t• Commune : ${commune}\n\t• Nature du projet : ${projectNature}\n\nLes documents nécessaires sont joints à ce mail.\n\nJe vous remercie de bien vouloir traiter ma demande et reste à votre disposition pour toute information complémentaire.\n\nCordialement,\n${nom}\nCIN : AD247747\nE‑mail : ${email}\nTéléphone : ${phone}\n\n--- Message du formulaire ---\n${message}`;

  // Create transporter with direct transport (no auth)
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions: any = {
    from: `"${nom || 'Website Form'}" <${process.env.SMTP_USER || 'noreply@audakhla.ma'}>`,
    replyTo: email, // so you can reply directly to the submitter
    to: 'zainabeob@gmail.com',
    subject: 'Nouvelle demande de note de renseignements',
    text: emailBody,
  };

  // Attach file if present (multipart/form‑data adds files to req.files when using next's default body parser disabled)
  if ((req as any).files && (req as any).files.attachment) {
    const attachment = (req as any).files.attachment;
    mailOptions['attachments'] = [
      {
        filename: attachment.originalFilename,
        // If the file is stored on disk, Nodemailer can read it directly.
        // We'll read the file synchronously for simplicity.
        content: require('fs').readFileSync(attachment.filepath),
      },
    ];
  }

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Email send error:', err);
    return res.status(500).json({ success: false, error: (err as any).message || 'Failed to send email' });
  }
}
