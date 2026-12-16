/**
 * Prefix a public asset path with the deployment base path.
 * next/link and metadata routes handle basePath themselves; plain <a href> and
 * <img src> pointing into /public do not, so they go through this helper.
 */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

export function asset(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
