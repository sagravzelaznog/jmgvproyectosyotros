import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { adminAuth, adminDb, initError } from '@/lib/firebase/firebase-admin';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    if (initError) {
      return NextResponse.json(
        { error: `Fallo SDK Admin: ${initError}` },
        { status: 500 }
      );
    }

    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const idToken = authHeader.split('Bearer ')[1];
    let decodedToken;
    try {
      decodedToken = await adminAuth.verifyIdToken(idToken);
    } catch {
      return NextResponse.json({ error: 'Token inválido o expirado' }, { status: 401 });
    }

    const uid = decodedToken.uid;
    const isAdmin = uid === process.env.NEXT_PUBLIC_ADMIN_UID;

    if (!isAdmin) {
      const userSnap = await adminDb.collection('Users').doc(uid).get();
      if (!userSnap.exists) {
        return NextResponse.json({ error: 'Sin acceso activo' }, { status: 403 });
      }
      const data = userSnap.data() || {};
      let validAccess = Boolean(data.hasAccess);
      if (data.expiresAt) {
        const exp = new Date(data.expiresAt);
        if (!isNaN(exp.getTime()) && new Date() > exp) {
          validAccess = false;
        }
      }
      if (!validAccess) {
        return NextResponse.json({ error: 'Acceso vencido o inactivo' }, { status: 403 });
      }
    }

    const customToken = await adminAuth.createCustomToken(uid);
    return NextResponse.json({ customToken });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Error generando token SSO';
    console.error('[SSO Token] Error:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
