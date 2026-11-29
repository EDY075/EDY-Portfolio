const PORTFOLIO_HOST = 'edy-gomes-portfolio-v2.edy-scanurl-family-worker.workers.dev';

export default {
  fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    const destination = new URL(request.url);
    destination.protocol = 'https:';
    destination.host = PORTFOLIO_HOST;
    return Response.redirect(destination, 301);
  },
};
