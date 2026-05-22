const cache = new Map();

function normalizeKey(key) {
  return String(key).trim().toLowerCase();
}

function get(key) {
  return cache.get(normalizeKey(key));
}

function set(key, value) {
  cache.set(normalizeKey(key), value);
  return value;
}

function has(key) {
  return cache.has(normalizeKey(key));
}

function clear() {
  cache.clear();
}

module.exports = {
  get,
  set,
  has,
  clear,
};
