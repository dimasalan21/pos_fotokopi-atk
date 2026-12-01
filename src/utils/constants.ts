/**
 * Application-wide constants and provisional research parameters.
 */

/** Minimum number of items with usage required before running K-Means ABC (provisional, to be set from pilot data). */
export const MIN_ITEMS = 15;

/** Default number of clusters for ABC classification (allowed input range: 2..6). */
export const DEFAULT_K = 3;

/** Default deterministic PRNG seed for K-Means initialization and demo data generation. */
export const DEFAULT_SEED = 42;
