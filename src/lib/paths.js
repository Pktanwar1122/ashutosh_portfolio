// prefix plain <a> hrefs and static files with the base path (next/link does this itself)
export function withBase(path) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;
}
