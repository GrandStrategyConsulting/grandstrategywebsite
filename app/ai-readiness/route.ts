import source from '../../public/ai-readiness-original.html?raw';

export function GET() {
  return new Response(source, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=3600',
    },
  });
}
