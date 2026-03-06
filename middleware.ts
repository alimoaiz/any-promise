import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from './lib/utils'

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Allow login page without authentication
  if (pathname === '/admin/login') {
    return NextResponse.next()
  }

  // Paths that require authentication
  const adminPaths = pathname.startsWith('/admin')
  const apiAdminPaths = pathname.startsWith('/api/admin')

  if (adminPaths || apiAdminPaths) {
    // Check for auth token in cookies
    const token = request.cookies.get('admin_token')?.value

    if (!token) {
      // Redirect to login for admin pages
      if (adminPaths) {
        return NextResponse.redirect(new URL('/admin/login', request.url))
      }
      // Return 401 for API routes
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify token
    const decoded = verifyToken(token)
    if (!decoded) {
      if (adminPaths) {
        return NextResponse.redirect(new URL('/admin/login', request.url))
      }
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
  ],
}
