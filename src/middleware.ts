import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Obtenemos la cookie de sesión
  const session = request.cookies.get('session')?.value

  // Si intenta ir a /invite y NO tiene sesión -> Login
  if (request.nextUrl.pathname.startsWith('/invite') && !session) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Si intenta ir al Login (/) y YA tiene sesión -> Invite
  if (request.nextUrl.pathname === '/' && session) {
    return NextResponse.redirect(new URL('/invite', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/invite'],
}