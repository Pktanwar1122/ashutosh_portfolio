'use client';

import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ALL, PAGE_SIZE } from '@/lib/works';

// category filter kept in the url (?category=Branding) so filtered views can be shared,
// plus "load more" paging. picking a new category starts again from the first page.
function useWorksFilter(projects, categories) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // only accept categories that exist; anything else in the url falls back to all
  const fromUrl = searchParams.get('category');
  const category = categories.find((name) => name.toLowerCase() === fromUrl?.toLowerCase()) ?? ALL;

  // page count is tracked per category, so switching filters resets it without an effect
  const [pages, setPages] = useState({ category, count: 1 });
  const pageCount = pages.category === category ? pages.count : 1;

  const filtered = category === ALL ? projects : projects.filter((p) => p.category === category);
  const visible = filtered.slice(0, pageCount * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  function categoryHandler(nextCategory) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextCategory === ALL) {
      params.delete('category');
    } else {
      params.set('category', nextCategory);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function loadMoreHandler() {
    setPages((prevPages) => {
      return {
        category,
        count: (prevPages.category === category ? prevPages.count : 1) + 1,
      };
    });
  }

  return { category, visible, total: filtered.length, hasMore, categoryHandler, loadMoreHandler };
}

export default useWorksFilter;
