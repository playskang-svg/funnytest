interface Fetcher {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

export interface Env {
  ASSETS: Fetcher;
}

// 2026-11-15 사용자 결정으로 사이트 제거(WO-261115-1757-dom-funny-remove).
// 모든 경로를 410 Gone + noindex 로 응답한다. robots.txt 만 200(크롤러가 410 을 확인할 수 있게 허용).
// Gemini 런타임 호출(/api/gemini/*)은 제거했다. 라우트·DNS 삭제는 며칠 뒤 사용자 승인 후 별도 진행.
const GONE_HTML = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>서비스를 종료했습니다</title>
<style>body{font-family:system-ui,'Malgun Gothic',sans-serif;background:#f8fafc;color:#1e293b;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0}main{text-align:center;padding:24px}h1{font-size:1.4rem;margin:0 0 12px}p{margin:0;color:#64748b}</style>
</head>
<body><main><h1>이 사이트는 서비스를 종료했습니다.</h1><p>그동안 이용해 주셔서 감사합니다.</p></main></body>
</html>`;

const ROBOTS = `User-agent: *
Allow: /
`;

export default {
  async fetch(request: Request, _env: Env, _ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/robots.txt') {
      return new Response(ROBOTS, {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
      });
    }

    return new Response(request.method === 'HEAD' ? null : GONE_HTML, {
      status: 410,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'public, max-age=300',
      },
    });
  },
};