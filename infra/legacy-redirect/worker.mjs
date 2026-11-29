const PORTFOLIO_ORIGIN = 'https://edy-gomes-portfolio-v2.edy-scanurl-family-worker.workers.dev';

const legacyRedirect = {
  fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    const source = new URL(request.url);
    const destination = new URL(PORTFOLIO_ORIGIN);
    destination.pathname = source.pathname;
    destination.search = source.search;
    return Response.redirect(destination, 301);
  },
};

export default legacyRedirect;
