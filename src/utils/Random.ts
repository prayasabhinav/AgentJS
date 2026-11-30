/**
 * The randomness AgentJS uses for its own choices (the order of a random scheduler, a wandering agent's push, the chance
 * that a connection forms). Until a seed is given it is Math.random. After seedRandom(seed) it is a small seeded generator
 * (mulberry32), so two runs that start from the same seed and make the same calls come out the same.
 */

let generator: (() => number) | null = null;

/** A seeded generator of numbers in [0, 1). */
export function seededGenerator(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Seed AgentJS's own randomness, or pass null to go back to Math.random. */
export function seedRandom(seed: number | null): void {
  generator = seed === null ? null : seededGenerator(seed);
}

/** A number in [0, 1): seeded if seedRandom was given a seed, Math.random otherwise. */
export function random(): number {
  return generator ? generator() : Math.random();
}
