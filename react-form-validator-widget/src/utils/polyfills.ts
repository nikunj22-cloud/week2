/**
 * Custom polyfills file to demonstrate understanding of advanced JS concepts
 * and to polyfill environments missing modern features.
 */

declare global {
  interface ObjectConstructor {
    myFromEntries<T = any>(entries: Iterable<readonly [PropertyKey, T]>): { [k: string]: T };
  }
}

// Polyfill for Object.fromEntries if it doesn't exist
if (!Object.myFromEntries) {
  Object.defineProperty(Object, 'myFromEntries', {
    value: function <T>(entries: Iterable<readonly [PropertyKey, T]>) {
      if (!entries || typeof entries[Symbol.iterator] !== 'function') {
        throw new TypeError('Object.myFromEntries requires an iterable');
      }
      const obj: { [k: string]: T } = {};
      for (const [key, val] of entries) {
        obj[key as string] = val;
      }
      return obj;
    },
    writable: true,
    configurable: true,
    enumerable: false,
  });
}

/**
 * Polyfill for structuredClone for deep cloning objects within form states
 */
export function deepClone<T>(obj: T): T {
  if (typeof structuredClone === 'function') {
    return structuredClone(obj);
  }
  // Fallback naive deep clone using JSON for environments without structuredClone
  return JSON.parse(JSON.stringify(obj));
}

// Ensure the file is treated as a module
export {};
