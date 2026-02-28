// import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';
// import { getToken } from '@/src/lib/auth';

import { NextRequest, NextResponse } from 'next/server';

// export async function middleware(request: NextRequest) {
//   const token = getToken({
//     cookies: request.cookies,
//   });

//   const isPublicPage =
//     request.nextUrl.pathname.startsWith('/login') ||
//     request.nextUrl.pathname.startsWith('/register');

//   // Se não tem token e tenta acessar área privada, vai para Login
//   if (!token && !isPublicPage) {
//     return NextResponse.redirect(new URL('/login', request.url));
//   }

//   // Se já tem token e tenta ir para Login, vai para Dashboard
//   if (token && isPublicPage) {
//     return NextResponse.redirect(new URL('/dashboard', request.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: [
//     '/dashboard/:path*',
//     '/settings/:path*',
//     '/login',
//     '/register',
//   ],
// };

export async function middleware(request: NextRequest) {
  return NextResponse.next();
}
