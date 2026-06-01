import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    
    // Core parameters
    const nom = formData.get('nom') as string || '';
    const email = formData.get('email') as string || '';
    const sujet = formData.get('sujet') as string || '';
    const message = formData.get('message') as string || '';
    const reference = formData.get('reference') as string || '';
    const province = formData.get('province') as string || '';
    const commune = formData.get('commune') as string || '';
    const projectNature = formData.get('projectNature') as string || '';
    const phone = formData.get('phone') as string || '';
    
    // E-Note specific parameters
    const cin = formData.get('cin') as string || '';
    const adresse = formData.get('adresse') as string || '';
    const pourCompteDe = formData.get('pourCompteDe') as string || '';
    const situeA = formData.get('situeA') as string || '';
    const typePropriete = formData.get('typePropriete') as string || '';

    // Pre-instruction specific parameters
    const date = formData.get('date') as string || '';
    const maitreOeuvre = formData.get('maitreOeuvre') as string || '';
    const montantInvestissement = formData.get('montantInvestissement') as string || '';
    const surfaceTerrain = formData.get('surfaceTerrain') as string || '';
    const surfaceBatie = formData.get('surfaceBatie') as string || '';
    const surfacePlanchers = formData.get('surfacePlanchers') as string || '';
    const cos = formData.get('cos') as string || '';
    const cus = formData.get('cus') as string || '';
    const nombreEmplois = formData.get('nombreEmplois') as string || '';
    const consistanceProjet = formData.get('consistanceProjet') as string || '';
    
    // Check if there is an attachment
    const attachmentFile = formData.get('attachment') as File | null;
    const attachments = [];
    let attachmentName = '';

    if (attachmentFile && attachmentFile.size > 0) {
      attachmentName = attachmentFile.name;
      const arrayBuffer = await attachmentFile.arrayBuffer();
      attachments.push({
        filename: attachmentFile.name,
        content: Buffer.from(arrayBuffer),
      });
    }

    // Determine form type and set up subject, plain text fallback, and HTML body
    let emailSubject = sujet;
    let emailBodyText = '';
    let emailHtml = '';

    // HTML Template styling
    const headerHtml = `
      <div style="font-family: Arial, sans-serif; font-size: 11px; color: #000; line-height: 1.4; margin-bottom: 25px; font-weight: bold; text-transform: uppercase;">
        ROYAUME DU MAROC<br>
        MINISTERE DE L'URBANISME ET DE<br>
        L'AMENAGEMENT DU TERRITOIRE<br>
        Agence Urbaine de Dakhla - Oued Eddahab
      </div>
    `;

    const customStyles = `
      <style>
        .section-header {
          background-color: #00a2c7;
          color: #ffffff !important;
          padding: 8px 12px;
          font-weight: bold;
          font-size: 14px;
          text-transform: uppercase;
          margin-top: 25px;
          margin-bottom: 12px;
        }
        .field-row {
          margin: 6px 0;
          font-size: 13px;
          font-family: Arial, sans-serif;
        }
        .field-row span {
          display: inline-block;
          width: 250px;
          color: #555;
        }
        .field-row strong {
          color: #000;
        }
      </style>
    `;

    if (sujet.includes('E-Note') || sujet.includes('renseignements')) {
      emailSubject = "nouvelle demande de 'NOTE DE RENSEIGNEMENTS'!";
      
      let statutFoncierStr = 'Non spécifié';
      if (typePropriete === 'titre_foncier') statutFoncierStr = 'T (Immatriculé)';
      else if (typePropriete === 'requisition') statutFoncierStr = "Réquisition d'immatriculation";
      else if (typePropriete === 'non_immatricule') statutFoncierStr = 'Non immatriculé';

      emailBodyText = `DEMANDE DE NOTE DE RENSEIGNEMENTS\n\n` +
        `Renseignements sur le demandeur :\n` +
        `- Nom et Prénom : ${nom}\n` +
        `- C.I.N : ${cin || phone}\n` +
        `- Adresse : ${adresse || 'Non renseignée'}\n` +
        `- En qualité de : ${pourCompteDe ? `Pour le compte de: ${pourCompteDe}` : 'Propriétaire'}\n\n` +
        `Renseignements sur le terrain :\n` +
        `- Référence Foncière : ${reference || 'Non spécifiée'}\n` +
        `- Statut foncier : ${statutFoncierStr}\n` +
        `- Adresse : ${situeA || 'Non renseignée'}\n` +
        `- Préfecture / Province : ${province || 'Oued Eddahab'}\n` +
        `- Commune : ${commune || 'Non spécifiée'}\n` +
        `- Nature du Projet : ${projectNature || 'Non spécifiée'}\n` +
        `- Nature de terrain : Terrain nu\n\n` +
        `Pièces jointes :\n` +
        `- Fichier joint : ${attachmentName || 'Aucun'}`;

      emailHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          ${customStyles}
        </head>
        <body style="font-family: Arial, sans-serif; padding: 20px; background-color: #ffffff; color: #333; max-width: 650px; margin: 0 auto;">
          ${headerHtml}
          
          <h2 style="font-size: 18px; font-weight: bold; text-align: center; margin-top: 15px; margin-bottom: 30px; text-transform: uppercase; color: #000; letter-spacing: 0.5px;">
            DEMANDE DE NOTE DE RENSEIGNEMENTS
          </h2>
          
          <div class="section-header">Renseignements sur le demandeur</div>
          <div class="field-row"><span>Nom et Prénom :</span> <strong>${nom}</strong></div>
          <div class="field-row"><span>C.I.N / Statut de la société :</span> <strong>${cin || phone}</strong></div>
          <div class="field-row"><span>Adresse :</span> <strong>${adresse || 'Non renseignée'}</strong></div>
          <div class="field-row"><span>E-mail :</span> <strong>${email && email !== 'noreply@audakhla.ma' ? email : 'Non renseigné'}</strong></div>
          <div class="field-row"><span>En qualité de :</span> <strong>${pourCompteDe ? `Pour le compte de: ${pourCompteDe}` : 'Propriétaire'}</strong></div>
          
          <div class="section-header">Renseignements sur le terrain</div>
          <div class="field-row"><span>Référence Foncière :</span> <strong>${reference || 'Non spécifiée'}</strong></div>
          <div class="field-row"><span>Statut foncier :</span> <strong>${statutFoncierStr}</strong></div>
          <div class="field-row"><span>Adresse :</span> <strong>${situeA || 'Non renseignée'}</strong></div>
          <div class="field-row"><span>Préfecture / Province :</span> <strong>${province || 'Oued Eddahab'}</strong></div>
          <div class="field-row"><span>Commune :</span> <strong>${commune || 'Non spécifiée'}</strong></div>
          <div class="field-row"><span>Nature du Projet :</span> <strong>${projectNature || 'Non spécifiée'}</strong></div>
          <div class="field-row"><span>Nature de terrain :</span> <strong>Terrain nu</strong></div>
          
          <div class="section-header">Pièces jointes</div>
          <div class="field-row"><span>Document transmis :</span> <strong>${attachmentName ? attachmentName : 'Aucun fichier joint'}</strong></div>
        </body>
        </html>
      `;
    } else if (sujet.includes('Pré-instruction') || sujet.includes('pre-instruction')) {
      emailSubject = "nouvelle demande de 'PRE-INSTRUCTION'!";
      
      emailBodyText = `DEMANDE DE PRE-INSTRUCTION EN LIGNE\n\n` +
        `Renseignements sur le demandeur :\n` +
        `- Maître d'ouvrage / Demandeur : ${nom}\n` +
        `- Maître d'œuvre / Architecte : ${maitreOeuvre || 'Non renseigné'}\n\n` +
        `Renseignements sur le projet :\n` +
        `- Date de demande : ${date || 'Non renseignée'}\n` +
        `- Commune : ${commune || 'Non spécifiée'}\n` +
        `- Nature du projet : ${projectNature || 'Non spécifiée'}\n` +
        `- Montant d'investissement : ${montantInvestissement ? `${montantInvestissement} Dhs` : 'Non renseigné'}\n` +
        `- Surface du terrain : ${surfaceTerrain ? `${surfaceTerrain} m²` : 'Non renseignée'}\n` +
        `- Surface bâtie : ${surfaceBatie ? `${surfaceBatie} m²` : 'Non renseignée'}\n` +
        `- Surface planchers : ${surfacePlanchers ? `${surfacePlanchers} m²` : 'Non renseignée'}\n` +
        `- COS : ${cos || 'Non spécifié'}\n` +
        `- CUS : ${cus || 'Non spécifié'}\n` +
        `- Nombre d'emplois à créer : ${nombreEmplois || 'Non spécifié'}\n` +
        `- Consistance du projet : ${consistanceProjet || 'Non renseignée'}\n\n` +
        `Pièces jointes :\n` +
        `- Fichier joint : ${attachmentName || 'Aucun'}`;

      emailHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          ${customStyles}
        </head>
        <body style="font-family: Arial, sans-serif; padding: 20px; background-color: #ffffff; color: #333; max-width: 650px; margin: 0 auto;">
          ${headerHtml}
          
          <h2 style="font-size: 18px; font-weight: bold; text-align: center; margin-top: 15px; margin-bottom: 30px; text-transform: uppercase; color: #000; letter-spacing: 0.5px;">
            DEMANDE DE PRE-INSTRUCTION EN LIGNE
          </h2>
          
          <div class="section-header">Renseignements sur le demandeur</div>
          <div class="field-row"><span>Maître d'ouvrage / Demandeur :</span> <strong>${nom}</strong></div>
          <div class="field-row"><span>Maître d'œuvre / Architecte :</span> <strong>${maitreOeuvre || 'Non renseigné'}</strong></div>
          <div class="field-row"><span>E-mail :</span> <strong>${email && email !== 'noreply@audakhla.ma' ? email : 'Non renseigné'}</strong></div>
          
          <div class="section-header">Renseignements sur le projet</div>
          <div class="field-row"><span>Date de demande :</span> <strong>${date || 'Non renseignée'}</strong></div>
          <div class="field-row"><span>Commune :</span> <strong>${commune || 'Non spécifiée'}</strong></div>
          <div class="field-row"><span>Nature du projet :</span> <strong>${projectNature || 'Non spécifiée'}</strong></div>
          <div class="field-row"><span>Montant d'investissement :</span> <strong>${montantInvestissement ? `${montantInvestissement} Dhs` : 'Non renseigné'}</strong></div>
          <div class="field-row"><span>Surface du terrain :</span> <strong>${surfaceTerrain ? `${surfaceTerrain} m²` : 'Non renseignée'}</strong></div>
          <div class="field-row"><span>Surface bâtie :</span> <strong>${surfaceBatie ? `${surfaceBatie} m²` : 'Non renseignée'}</strong></div>
          <div class="field-row"><span>Surface planchers :</span> <strong>${surfacePlanchers ? `${surfacePlanchers} m²` : 'Non renseignée'}</strong></div>
          <div class="field-row"><span>COS :</span> <strong>${cos || 'Non spécifié'}</strong></div>
          <div class="field-row"><span>CUS :</span> <strong>${cus || 'Non spécifié'}</strong></div>
          <div class="field-row"><span>Nombre d'emplois à créer :</span> <strong>${nombreEmplois || 'Non spécifié'}</strong></div>
          <div class="field-row"><span>Consistance du projet :</span> <strong>${consistanceProjet || 'Non renseignée'}</strong></div>
          
          <div class="section-header">Pièces jointes</div>
          <div class="field-row"><span>Document transmis :</span> <strong>${attachmentName ? attachmentName : 'Aucun fichier joint'}</strong></div>
        </body>
        </html>
      `;
    } else {
      // General Contact Form
      emailSubject = `[Contact] ${sujet || 'Nouveau message de contact'} - ${nom}`;
      
      emailBodyText = `MESSAGE DE CONTACT\n\n` +
        `Informations de contact :\n` +
        `- Nom : ${nom}\n` +
        `- E-mail de contact : ${email}\n` +
        `- Téléphone : ${phone || 'Non renseigné'}\n\n` +
        `Détails du message :\n` +
        `- Sujet : ${sujet || 'Non spécifié'}\n` +
        `- Province : ${province || 'Non spécifiée'}\n` +
        `- Commune : ${commune || 'Non spécifiée'}\n` +
        `- Référence foncière : ${reference || 'Non spécifiée'}\n` +
        `- Nature du projet : ${projectNature || 'Non spécifiée'}\n\n` +
        `Message :\n${message}`;

      emailHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          ${customStyles}
        </head>
        <body style="font-family: Arial, sans-serif; padding: 20px; background-color: #ffffff; color: #333; max-width: 650px; margin: 0 auto;">
          ${headerHtml}
          
          <h2 style="font-size: 18px; font-weight: bold; text-align: center; margin-top: 15px; margin-bottom: 30px; text-transform: uppercase; color: #000; letter-spacing: 0.5px;">
            MESSAGE DE CONTACT
          </h2>
          
          <div class="section-header">Informations de contact</div>
          <div class="field-row"><span>Nom :</span> <strong>${nom}</strong></div>
          <div class="field-row"><span>Email de contact :</span> <strong>${email}</strong></div>
          <div class="field-row"><span>Téléphone :</span> <strong>${phone || 'Non renseigné'}</strong></div>
          
          <div class="section-header">Détails du message</div>
          <div class="field-row"><span>Sujet :</span> <strong>${sujet || 'Non spécifié'}</strong></div>
          <div class="field-row"><span>Province :</span> <strong>${province || 'Non spécifiée'}</strong></div>
          <div class="field-row"><span>Commune :</span> <strong>${commune || 'Non spécifiée'}</strong></div>
          <div class="field-row"><span>Référence foncière :</span> <strong>${reference || 'Non spécifiée'}</strong></div>
          <div class="field-row"><span>Nature du projet :</span> <strong>${projectNature || 'Non spécifiée'}</strong></div>
          
          <div class="section-header">Message</div>
          <div style="font-size: 13px; background-color: #f8fafc; padding: 15px; border-left: 4px solid #00a2c7; white-space: pre-wrap; font-family: Arial, sans-serif;">${message}</div>
          
          ${attachmentName ? `
            <div class="section-header">Pièces jointes</div>
            <div class="field-row"><span>Document transmis :</span> <strong>${attachmentName}</strong></div>
          ` : ''}
        </body>
        </html>
      `;
    }

    // Configure SMTP transporter
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT) || 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpSecure = process.env.SMTP_SECURE === 'true';

    // Validate SMTP config. If placeholder values are found, we log it and return error.
    if (!smtpHost || smtpHost === 'your_smtp_host' || !smtpUser || smtpUser === 'your_email@example.com') {
      console.warn("SMTP configuration is not set up correctly in .env.local. Using fallback logging.");
      return NextResponse.json({
        success: false,
        error: "Le serveur SMTP n'est pas configuré. Veuillez renseigner vos identifiants SMTP dans le fichier .env.local de l'application."
      }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const mailOptions = {
      from: `"Agence Urbaine OUED EDDAHAB - AOUSSERD" <${smtpUser}>`,
      replyTo: email && email !== 'noreply@audakhla.ma' ? email : smtpUser,
      to: 'zainabeob@gmail.com',
      subject: emailSubject,
      text: emailBodyText,
      html: emailHtml,
      attachments,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error in enote-contact API:', error);
    return NextResponse.json({ success: false, error: error.message || 'Une erreur est survenue lors de l\'envoi du mail.' }, { status: 500 });
  }
}
