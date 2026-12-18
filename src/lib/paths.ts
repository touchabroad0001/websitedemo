export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Prepends NEXT_PUBLIC_BASE_PATH to local /images or /brochures paths
 * so static exports hosted on a GitHub Pages subpath resolve cleanly.
 */
export function assetPath(path: string): string {
  if (!path || path.startsWith("http") || path.startsWith("data:")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
