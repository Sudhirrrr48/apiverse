import { readCollection, writeCollection, resetAllCollections, getDefaults } from './storageService';
import { buildResponse, makeId, statusDescription } from '../utils/responseUtils';

const RESOURCE_SCHEMAS = {
  users: {
    required: ['name', 'email', 'role'],
    fields: ['id', 'name', 'email', 'role'],
    label: 'user',
  },
  products: {
    required: ['name', 'price', 'category', 'inStock'],
    fields: ['id', 'name', 'price', 'category', 'inStock'],
    label: 'product',
  },
  posts: {
    required: ['title', 'body', 'authorId'],
    fields: ['id', 'title', 'body', 'authorId'],
    label: 'post',
  },
};

function normalizePath(path) {
  if (!path) return '/';
  let p = path.trim();
  p = p.split('?')[0];
  if (!p.startsWith('/')) p = '/' + p;
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  return p;
}

function parsePath(path) {
  const clean = normalizePath(path);
  const parts = clean.split('/').filter(Boolean);
  const resource = parts[0] || null;
  const idPart = parts[1];
  const id = idPart !== undefined ? Number(idPart) : null;
  return { resource, id, clean, extra: parts.slice(2) };
}

function validateResource(resource) {
  return Object.prototype.hasOwnProperty.call(RESOURCE_SCHEMAS, resource);
}

function pickKnownFields(resource, payload, { allowPartial = false } = {}) {
  const schema = RESOURCE_SCHEMAS[resource];
  const out = {};
  for (const key of schema.fields) {
    if (key === 'id') continue;
    if (Object.prototype.hasOwnProperty.call(payload, key)) {
      out[key] = payload[key];
    }
  }
  if (!allowPartial) {
    for (const key of schema.required) {
      if (!Object.prototype.hasOwnProperty.call(out, key)) {
        return { ok: false, missing: key };
      }
    }
  }
  return { ok: true, data: out };
}

function ensureJsonBody(body) {
  if (body === undefined || body === null || body === '') {
    return { ok: false, error: 'Request body is required for this method. Provide a JSON object.' };
  }
  if (typeof body === 'object') return { ok: true, data: body };
  if (typeof body === 'string') {
    try {
      const parsed = JSON.parse(body);
      if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { ok: false, error: 'Request body must be a JSON object (not an array or primitive).' };
      }
      return { ok: true, data: parsed };
    } catch (e) {
      return { ok: false, error: `Invalid JSON body: ${e.message}` };
    }
  }
  return { ok: false, error: 'Request body must be valid JSON.' };
}

function withMeta(data, message) {
  if (Array.isArray(data)) {
    return { message, count: data.length, data };
  }
  return { message, data };
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function simulateRequest({ method, url, body, headers }) {
  const started = performance.now();
  const latency = 280 + Math.round(Math.random() * 420);
  await delay(latency);

  const upperMethod = (method || 'GET').toUpperCase();
  const { resource, id, clean, extra } = parsePath(url || '/');

  if (!resource) {
    const res = buildResponse(400, statusDescription(400), {
      error: 'Bad Request',
      message: 'Missing endpoint. Try something like /users or /products/1.',
      example: '/users',
    });
    res.timeMs = Math.round(performance.now() - started);
    return res;
  }

  if (!validateResource(resource)) {
    const res = buildResponse(404, statusDescription(404), {
      error: 'Not Found',
      message: `Unknown resource "${resource}". Available resources: users, products, posts.`,
    });
    res.timeMs = Math.round(performance.now() - started);
    return res;
  }

  if (extra.length > 0) {
    const res = buildResponse(404, statusDescription(404), {
      error: 'Not Found',
      message: `Endpoint "${clean}" is not supported in this playground.`,
    });
    res.timeMs = Math.round(performance.now() - started);
    return res;
  }

  if (id !== null && (!Number.isInteger(id) || id <= 0)) {
    const res = buildResponse(400, statusDescription(400), {
      error: 'Bad Request',
      message: 'Resource ID must be a positive integer.',
    });
    res.timeMs = Math.round(performance.now() - started);
    return res;
  }

  const schema = RESOURCE_SCHEMAS[resource];
  const collection = readCollection(resource);

  let response;

  switch (upperMethod) {
    case 'GET': {
      if (id === null) {
        response = buildResponse(200, statusDescription(200), withMeta(collection, `${schema.label} list fetched successfully.`));
      } else {
        const item = collection.find((entry) => Number(entry.id) === Number(id));
        if (!item) {
          response = buildResponse(404, statusDescription(404), {
            error: 'Not Found',
            message: `${schema.label} with id ${id} was not found.`,
          });
        } else {
          response = buildResponse(200, statusDescription(200), withMeta(item, `${schema.label} fetched successfully.`));
        }
      }
      break;
    }

    case 'POST': {
      if (id !== null) {
        response = buildResponse(405, statusDescription(405), {
          error: 'Method Not Allowed',
          message: `POST is used on a collection endpoint like /${resource}, not /${resource}/${id}.`,
        });
        break;
      }
      const parsed = ensureJsonBody(body);
      if (!parsed.ok) {
        response = buildResponse(400, statusDescription(400), { error: 'Bad Request', message: parsed.error });
        break;
      }
      const picked = pickKnownFields(resource, parsed.data, { allowPartial: false });
      if (!picked.ok) {
        response = buildResponse(400, statusDescription(400), {
          error: 'Bad Request',
          message: `Missing required field "${picked.missing}" for ${schema.label}.`,
          required: schema.required,
        });
        break;
      }
      const newItem = { id: makeId(collection), ...picked.data };
      const next = [...collection, newItem];
      writeCollection(resource, next);
      response = buildResponse(201, statusDescription(201), withMeta(newItem, `${schema.label} created successfully.`), {
        location: `/${resource}/${newItem.id}`,
      });
      break;
    }

    case 'PUT': {
      if (id === null) {
        response = buildResponse(405, statusDescription(405), {
          error: 'Method Not Allowed',
          message: `PUT requires a specific resource id, e.g. /${resource}/1.`,
        });
        break;
      }
      const parsed = ensureJsonBody(body);
      if (!parsed.ok) {
        response = buildResponse(400, statusDescription(400), { error: 'Bad Request', message: parsed.error });
        break;
      }
      const picked = pickKnownFields(resource, parsed.data, { allowPartial: false });
      if (!picked.ok) {
        response = buildResponse(400, statusDescription(400), {
          error: 'Bad Request',
          message: `PUT replaces the full record. Missing required field "${picked.missing}".`,
          required: schema.required,
        });
        break;
      }
      const index = collection.findIndex((entry) => Number(entry.id) === Number(id));
      if (index === -1) {
        response = buildResponse(404, statusDescription(404), {
          error: 'Not Found',
          message: `${schema.label} with id ${id} was not found, so it could not be replaced.`,
        });
        break;
      }
      const replaced = { id: Number(id), ...picked.data };
      const next = [...collection];
      next[index] = replaced;
      writeCollection(resource, next);
      response = buildResponse(200, statusDescription(200), withMeta(replaced, `${schema.label} replaced successfully.`));
      break;
    }

    case 'PATCH': {
      if (id === null) {
        response = buildResponse(405, statusDescription(405), {
          error: 'Method Not Allowed',
          message: `PATCH requires a specific resource id, e.g. /${resource}/1.`,
        });
        break;
      }
      const parsed = ensureJsonBody(body);
      if (!parsed.ok) {
        response = buildResponse(400, statusDescription(400), { error: 'Bad Request', message: parsed.error });
        break;
      }
      const picked = pickKnownFields(resource, parsed.data, { allowPartial: true });
      if (!picked.ok || Object.keys(picked.data).length === 0) {
        response = buildResponse(400, statusDescription(400), {
          error: 'Bad Request',
          message: `PATCH needs at least one valid field to update. Allowed fields: ${schema.required.join(', ')}.`,
          allowed: schema.required,
        });
        break;
      }
      const index = collection.findIndex((entry) => Number(entry.id) === Number(id));
      if (index === -1) {
        response = buildResponse(404, statusDescription(404), {
          error: 'Not Found',
          message: `${schema.label} with id ${id} was not found, so it could not be updated.`,
        });
        break;
      }
      const updated = { ...collection[index], ...picked.data, id: Number(id) };
      const next = [...collection];
      next[index] = updated;
      writeCollection(resource, next);
      response = buildResponse(200, statusDescription(200), withMeta(updated, `${schema.label} updated successfully.`));
      break;
    }

    case 'DELETE': {
      if (id === null) {
        response = buildResponse(405, statusDescription(405), {
          error: 'Method Not Allowed',
          message: `DELETE requires a specific resource id, e.g. /${resource}/1.`,
        });
        break;
      }
      const index = collection.findIndex((entry) => Number(entry.id) === Number(id));
      if (index === -1) {
        response = buildResponse(404, statusDescription(404), {
          error: 'Not Found',
          message: `${schema.label} with id ${id} was not found, so nothing was deleted.`,
        });
        break;
      }
      const removed = collection[index];
      const next = collection.filter((entry) => Number(entry.id) !== Number(id));
      writeCollection(resource, next);
      response = buildResponse(200, statusDescription(200), {
        message: `${schema.label} deleted successfully.`,
        deleted: removed,
      });
      break;
    }

    default: {
      response = buildResponse(405, statusDescription(405), {
        error: 'Method Not Allowed',
        message: `Method ${upperMethod} is not supported. Use GET, POST, PUT, PATCH, or DELETE.`,
      });
    }
  }

  response.timeMs = Math.round(performance.now() - started);
  response.request = {
    method: upperMethod,
    url: clean,
    headers: headers || { Accept: 'application/json' },
  };
  return response;
}

export function resetSimulatorData() {
  resetAllCollections();
  return {
    users: getDefaults('users'),
    products: getDefaults('products'),
    posts: getDefaults('posts'),
  };
}

export function getResourceSchema(resource) {
  return RESOURCE_SCHEMAS[resource] || null;
}

export function listResources() {
  return Object.keys(RESOURCE_SCHEMAS);
}
