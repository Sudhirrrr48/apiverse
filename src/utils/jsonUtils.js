export function safeJsonParse(value) {
  try {
    return { ok: true, data: JSON.parse(value) };
  } catch (error) {
    return { ok: false, error: error.message || 'Invalid JSON' };
  }
}

export function prettyJson(value) {
  return JSON.stringify(value, null, 2);
}

export function formatJsonString(value) {
  const parsed = JSON.parse(value);
  return JSON.stringify(parsed, null, 2);
}

export function minifyJsonString(value) {
  const parsed = JSON.parse(value);
  return JSON.stringify(parsed);
}

export function getJsonErrorDetails(source) {
  try {
    JSON.parse(source);
    return null;
  } catch (e) {
    const message = e.message || 'Invalid JSON';
    // Try to extract position from V8-style "at position N"
    const match = message.match(/position\s(\d+)/i);
    let line = null;
    let column = null;
    if (match) {
      const pos = Number(match[1]);
      const upToPos = source.slice(0, pos);
      const lines = upToPos.split('\n');
      line = lines.length;
      column = lines[lines.length - 1].length + 1;
    }
    return { message, line, column };
  }
}

export function summarizeValue(value) {
  if (Array.isArray(value)) return `Array(${value.length})`;
  if (value && typeof value === 'object') return `{${Object.keys(value).length} keys}`;
  if (typeof value === 'string') return JSON.stringify(value);
  return String(value);
}
