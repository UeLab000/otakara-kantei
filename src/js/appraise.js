// Pure rules: no DOM, network, clock, or hidden random state.
export function hashSeed(value) {
  let h = 2166136261;
  for (const ch of String(value)) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  return h >>> 0;
}
export function resolveText(text, slots) {
  return String(text ?? '').replace(/\{([^}]+)\}/g, (all, key) => slots[key] ?? all);
}
const pick = (items, seed) => items[seed % items.length];
export function mapPredictions(predictions, labelMap) {
  return predictions.map(p => ({ ...p, categoryId: labelMap.labels[p.className] ?? null }))
    .sort((a, b) => b.probability - a.probability || a.className.localeCompare(b.className, 'en'));
}
export function recognitionDecision(predictions, labelMap) {
  const mapped = mapPredictions(predictions, labelMap);
  const first = mapped[0];
  const other = mapped.find(p => p.categoryId !== first?.categoryId);
  // Require evidence of an alternative category; no renormalizing top-k scores.
  const automatic = Boolean(first?.categoryId && first.probability >= .6 && other && first.probability - other.probability >= .2);
  const seen = new Set();
  const candidates = mapped.filter(p => p.categoryId && !seen.has(p.categoryId) && seen.add(p.categoryId)).slice(0, 3);
  return { automatic, categoryId: automatic ? first.categoryId : null, candidates };
}
export function appraise(recognition, features, seed, { treasures, fallback, labelMap }) {
  const n = hashSeed(seed);
  const categoryId = recognition?.categoryId ?? recognitionDecision(recognition?.predictions ?? [], labelMap).categoryId;
  const category = treasures.categories.find(c => c.id === categoryId);
  const world = treasures.world;
  if (category) {
    const entry = pick(category.names, n);
    const jitter = Math.min(.15, Math.max(0, category.jitter ?? treasures.defaults.jitter ?? .15));
    const baseValue = category.value;
    const factor = ((hashSeed(`${seed}:price`) / 4294967295) * 2 - 1) * jitter;
    const price = Math.min(Math.floor(baseValue * (1 + jitter)), Math.max(Math.ceil(baseValue * (1 - jitter)), Math.round(baseValue * (1 + factor))));
    return { categoryId, name: resolveText(entry.name, world), type: entry.type, price, baseValue,
      weight: category.weight, maxCarriers: category.maxCarriers, series: category.series,
      description: resolveText(entry.description, world), analysis: resolveText(pick(category.comments.analysis, n), world),
      comment: resolveText(pick(category.comments.boss, hashSeed(`${seed}:boss`)), world), source: recognition?.manual ? 'manual' : 'model' };
  }
  const p = fallback.parts;
  const featurePart = (key, id, defaultId) => p[key].find(v => v.id === id) ?? p[key].find(v => v.id === defaultId);
  const color = featurePart('colors', features?.color, fallback.defaults.color);
  const shape = featurePart('shapes', features?.shape, fallback.defaults.shape);
  const size = featurePart('sizes', features?.size, fallback.defaults.size);
  const prefix = pick(p.prefixes, n), suffix = pick(p.suffixes, hashSeed(`${seed}:suffix`));
  const template = pick(fallback.templates, hashSeed(`${seed}:template`));
  const slots = { ...world, ...Object.fromEntries(Object.entries({ color, shape, size, prefix, suffix }).map(([k,v]) => [k,v.text])) };
  const name = resolveText(template.pattern, slots);
  const parts = [color, shape, size, prefix, suffix, template];
  const price = fallback.base.value + parts.reduce((s, p) => s + p.value, 0);
  const weight = Math.max(1, fallback.base.weight + parts.reduce((s, p) => s + p.weight, 0));
  return { categoryId: null, name, type: template.type, price, baseValue: price, weight, maxCarriers: weight + Math.ceil(weight / 2),
    series: '用途不明の収蔵品', source: 'fallback',
    description: resolveText(fallback.descriptionTemplates.find(d => d.id === template.id).text, { ...slots, name }),
    analysis: resolveText(pick(fallback.comments.analysis, n), world), comment: resolveText(pick(fallback.comments.boss, n), world) };
}
