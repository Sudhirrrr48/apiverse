import { statusDescription } from '../utils/responseUtils';

function normalizeHeaders(input) {
  if (!input) return {};
  if (typeof input === 'object' && !Array.isArray(input)) return input;
  if (typeof input === 'string') {
    const trimmed = input.trim();
    if (!trimmed) return {};
    const parsed = JSON.parse(trimmed);
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Headers must be a JSON object.');
    }
    return parsed;
  }
  throw new Error('Headers must be a JSON object.');
}

function shouldSendBody(method) {
  return ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method.toUpperCase());
}

export async function sendExternalRequest({ method, url, headers, body }) {
  const upperMethod = (method || 'GET').toUpperCase();
  const started = performance.now();

  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch {
    return {
      ok: false,
      error: 'Invalid URL',
      message: 'Please enter a valid URL, including https://',
      timeMs: 0,
    };
  }
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    return {
      ok: false,
      error: 'Invalid URL',
      message: 'Only http:// and https:// URLs are supported.',
      timeMs: 0,
    };
  }

  let headerObj;
  try {
    headerObj = normalizeHeaders(headers);
  } catch (e) {
    return { ok: false, error: 'Invalid headers', message: e.message, timeMs: 0 };
  }

  const options = {
    method: upperMethod,
    headers: headerObj,
  };

  if (shouldSendBody(upperMethod) && body && String(body).trim() !== '') {
    // Validate JSON body if content-type indicates JSON or body looks like JSON
    const contentType = Object.entries(headerObj).find(([k]) => k.toLowerCase() === 'content-type')?.[1] || '';
    const looksJson = String(body).trim().startsWith('{') || String(body).trim().startsWith('[');
    if (contentType.includes('application/json') || looksJson) {
      try {
        JSON.parse(body);
      } catch (e) {
        return { ok: false, error: 'Invalid JSON body', message: e.message, timeMs: 0 };
      }
    }
    options.body = body;
  }

  try {
    const response = await fetch(parsedUrl.toString(), options);
    const timeMs = Math.round(performance.now() - started);

    const headersOut = {};
    response.headers.forEach((value, key) => {
      headersOut[key] = value;
    });

    const contentType = response.headers.get('content-type') || '';
    const rawText = await response.text();
    let parsedBody = rawText;
    let isJson = false;

    if (contentType.includes('application/json')) {
      try {
        parsedBody = JSON.parse(rawText);
        isJson = true;
      } catch {
        parsedBody = rawText;
      }
    } else {
      // Try parsing as JSON anyway, in case content-type is missing/wrong
      try {
        parsedBody = JSON.parse(rawText);
        isJson = true;
      } catch {
        parsedBody = rawText;
      }
    }

    return {
      ok: true,
      response: {
        status: response.status,
        statusText: response.statusText || statusDescription(response.status),
        ok: response.ok,
        headers: headersOut,
        body: parsedBody,
        rawText,
        isJson,
        timeMs,
        url: parsedUrl.toString(),
      },
    };
  } catch (e) {
    const timeMs = Math.round(performance.now() - started);
    // Browser fetch errors are usually TypeError (CORS, network, DNS)
    const message = e.message || 'Network error';
    const isCorsLikely = message.toLowerCase().includes('failed to fetch') || message.toLowerCase().includes('network');
    return {
      ok: false,
      error: isCorsLikely ? 'Request failed (network or CORS)' : 'Request failed',
      message: isCorsLikely
        ? 'The browser could not complete this request. This often happens because of CORS restrictions on the target API, a network issue, or an invalid endpoint. Try a public API that allows browser requests (like JSONPlaceholder) or use the simulated playground.'
        : message,
      timeMs,
    };
  }
}
