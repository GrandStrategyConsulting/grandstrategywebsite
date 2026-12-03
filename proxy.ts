import { NextResponse, type NextRequest } from 'next/server';

const alternateHosts = new Set([
  'grandstrategy.llc',
  'grandstrategy-website.dailey.cloud',
]);

export function proxy(request: NextRequest) {
  const forwardedHost = request.headers.get('x-forwarded-host');
  const host = (forwardedHost ?? request.headers.get('host') ?? '').split(':')[0].toLowerCase();

  if (!alternateHosts.has(host)) {
    return NextResponse.next();
  }

  const canonicalUrl = request.nextUrl.clone();
  canonicalUrl.protocol = 'https:';
  canonicalUrl.host = 'www.grandstrategy.llc';

  return NextResponse.redirect(canonicalUrl, 308);
}

export const config = {
  matcher: '/:path*',
};
