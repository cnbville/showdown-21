// real multiplication and minus signs in every text, whatever the object looks like. Ids stay as they are
const signs = o => typeof o === "string" ? o.replace(/ x (?=\S)/g, " \u00d7 ").replace(/ - (?=\S)/g, " \u2212 ").replace(/(^|[\s(*])-(?=[$\d])/g, "$1\u2212") : Array.isArray(o) ? o.map(signs) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, k === "id" ? v : signs(v)])) : o;
module.exports = signs;
