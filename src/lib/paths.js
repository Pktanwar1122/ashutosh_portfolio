// prefix plain <a>/<video> paths with the base path when one is configured (next/link does this itself)
export function withBase(path) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;
}
