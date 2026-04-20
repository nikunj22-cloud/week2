/**
 * Custom polyfills file to demonstrate understanding of advanced JS concepts
 * and to polyfill environments missing modern features.
 */
declare global {
    interface ObjectConstructor {
        myFromEntries<T = any>(entries: Iterable<readonly [PropertyKey, T]>): {
            [k: string]: T;
        };
    }
}
/**
 * Polyfill for structuredClone for deep cloning objects within form states
 */
export declare function deepClone<T>(obj: T): T;
export {};
