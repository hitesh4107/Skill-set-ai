export function hashString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function seededRandom(seed: string) {
  let state = hashString(seed) || 7;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}
