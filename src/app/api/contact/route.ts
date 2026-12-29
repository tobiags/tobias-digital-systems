import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, projectType, message } = body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Veuillez renseigner un nom valide (au moins 2 caractères).' },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Veuillez renseigner une adresse email valide.' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      return NextResponse.json(
        { error: 'Veuillez décrire brièvement votre projet ou votre besoin.' },
        { status: 400 }
      );
    }

    if (name.length > 200 || email.length > 254 || message.length > 10000 ||
        /[\r\n]/.test(email) || (projectType && (typeof projectType !== 'string' || projectType.length > 200))) {
      return NextResponse.json({ error: 'Les informations fournies sont invalides.' }, { status: 400 });
    }

    const password = process.env.CONTACT_SMTP_PASSWORD;
    if (!password) {
      return NextResponse.json(
        { error: 'Le formulaire est temporairement indisponible. Veuillez utiliser les coordonnées indiquées sur cette page.' },
        { status: 503 }
      );
    }

    const address = 'contact@tobiasagossou.com';
    const transport = nodemailer.createTransport({
      host: 'mail.tobiasagossou.com',
      port: 465,
      secure: true,
      auth: { user: address, pass: password },
      connectionTimeout: 10000,
    });

    await transport.sendMail({
      from: address,
      to: address,
      replyTo: email.trim(),
      subject: 'Nouvelle demande depuis le site',
      text: `Nom : ${name.trim()}\nEmail : ${email.trim()}\nDomaine : ${projectType || 'Non spécifié'}\n\n${message.trim()}`,
    });

    return NextResponse.json({ success: true, message: 'Votre message a été envoyé.' }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Une erreur interne est survenue lors de l’envoi.' },
      { status: 500 }
    );
  }
}
