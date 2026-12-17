export function buildResponse(status, statusText, data, extraHeaders = {}) {
  return {
    status,
    statusText,
    ok: status >= 200 && status < 300,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'x-powered-by': 'APIverse Simulator',
      ...extraHeaders,
    },
    body: data,
    timeMs: 0,
  };
}

export function statusDescription(status) {
  const map = {
    200: 'OK',
    201: 'Created',
    204: 'No Content',
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    405: 'Method Not Allowed',
    409: 'Conflict',
    429: 'Too Many Requests',
    500: 'Internal Server Error',
  };
  return map[status] || 'Response';
}

export function methodColor(method) {
  const m = (method || '').toUpperCase();
  const map = {
    GET: { bg: '#D9F99D', fg: '#365314', chip: 'method-get' },
    POST: { bg: '#BFDBFE', fg: '#1e3a8a', chip: 'method-post' },
    PUT: { bg: '#FED7AA', fg: '#9a3412', chip: 'method-put' },
    PATCH: { bg: '#FEF08A', fg: '#854d0e', chip: 'method-patch' },
    DELETE: { bg: '#FECACA', fg: '#991b1b', chip: 'method-delete' },
  };
  return map[m] || { bg: '#E5E7EB', fg: '#111827', chip: '' };
}

export function makeId(items) {
  const max = items.reduce((acc, item) => Math.max(acc, Number(item.id) || 0), 0);
  return max + 1;
}
