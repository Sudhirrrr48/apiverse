import { initialUsers } from '../data/users';
import { initialProducts } from '../data/products';
import { initialPosts } from '../data/posts';

const STORAGE_PREFIX = 'apiverse_';

export const STORAGE_KEYS = {
  users: STORAGE_PREFIX + 'users',
  products: STORAGE_PREFIX + 'products',
  posts: STORAGE_PREFIX + 'posts',
};

const DEFAULTS = {
  users: initialUsers,
  products: initialProducts,
  posts: initialPosts,
};

export function readCollection(resource) {
  const key = STORAGE_KEYS[resource];
  if (!key) return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(DEFAULTS[resource]));
      return JSON.parse(JSON.stringify(DEFAULTS[resource]));
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error('Invalid stored data');
    return parsed;
  } catch {
    // If storage is corrupt, self-heal to defaults.
    localStorage.setItem(key, JSON.stringify(DEFAULTS[resource]));
    return JSON.parse(JSON.stringify(DEFAULTS[resource]));
  }
}

export function writeCollection(resource, data) {
  const key = STORAGE_KEYS[resource];
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(data));
}

export function resetCollection(resource) {
  const key = STORAGE_KEYS[resource];
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(DEFAULTS[resource]));
  return JSON.parse(JSON.stringify(DEFAULTS[resource]));
}

export function resetAllCollections() {
  Object.keys(DEFAULTS).forEach((resource) => resetCollection(resource));
}

export function getDefaults(resource) {
  return JSON.parse(JSON.stringify(DEFAULTS[resource] || []));
}
