import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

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

    return NextResponse.json(
      {
        error: 'Le formulaire est temporairement indisponible. Veuillez utiliser les coordonnées indiquées sur cette page.',
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Une erreur interne est survenue lors de l’envoi.' },
      { status: 500 }
    );
  }
}
