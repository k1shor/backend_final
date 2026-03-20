function parseJSON(value, fallback) {
  if (value === undefined || value === null || value === '') return fallback;
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function normalizeBoolean(value) {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  if (typeof value === 'string') return ['true', '1', 'yes', 'on'].includes(value.toLowerCase());
  return false;
}

function serializeDoc(row) {
  if (!row) return null;
  const cloned = { ...row };
  for (const key of Object.keys(cloned)) {
    if (typeof cloned[key] === 'string' && (cloned[key].startsWith('{') || cloned[key].startsWith('['))) {
      try {
        cloned[key] = JSON.parse(cloned[key]);
      } catch {}
    }
    if (cloned[key] instanceof Date) {
      cloned[key] = cloned[key].toISOString();
    }
  }
  return cloned;
}

module.exports = { parseJSON, normalizeBoolean, serializeDoc };
