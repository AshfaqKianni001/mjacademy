export const BASE_PATH = "/mjacademy";

export function withBasePath(path: string): string {
  if (!path.startsWith("/") || path.startsWith(BASE_PATH)) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}

