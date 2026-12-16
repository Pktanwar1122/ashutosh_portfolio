import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
// next/navigation needs the app router; a small stand-in keeps the url state testable
const navigation = vi.hoisted(() => ({ params: new URLSearchParams(), replace: vi.fn() }));
vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace: navigation.replace }),
  usePathname: () => '/works/',
  useSearchParams: () => navigation.params,
}));

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ThemeToggle from '@/components/ThemeToggle';
import WorksList from '@/components/WorksList';
import projects from '@/content/projects';
import site from '@/content/site';
import { getCategories, getStripItems } from '@/lib/projects';

describe('Header', () => {
  it('links to works, about and contact (no news page)', () => {
    render(<Header />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    ['Works', 'About', 'Contact'].forEach((label) => {
      expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument();
    });
    expect(within(nav).queryByRole('link', { name: 'News' })).not.toBeInTheDocument();
  });
});

describe('ThemeToggle', () => {
  it('switches between dark and light on the html element', async () => {
    render(<ThemeToggle />);
    const toggle = screen.getByRole('switch', { name: 'Light mode' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('light');
    await waitFor(() => expect(toggle).toHaveAttribute('aria-checked', 'true'));
    fireEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});

describe('Footer', () => {
  it('links to email and every social profile', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      `mailto:${site.email}`,
    );
    site.socials.forEach((social) => {
      expect(screen.getByRole('link', { name: social.label })).toHaveAttribute('href', social.href);
    });
  });
});

describe('WorksList', () => {
  // ten fake projects so paging kicks in (page size is 8)
  const many = Array.from({ length: 10 }, (_, i) => {
    return {
      slug: `p-${i}`,
      title: `Project ${i}`,
      category: i % 2 ? 'Branding' : 'Campaign',
      cover: '/x.webp',
      coverAlt: `cover ${i}`,
    };
  });
  const cats = ['Campaign', 'Branding', 'Video'];

  beforeEach(() => {
    navigation.replace.mockClear();
    navigation.params = new URLSearchParams();
  });

  it('shows the first 8 works, then the rest after "load more"', () => {
    render(<WorksList projects={many} categories={cats} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(8);
    fireEvent.click(screen.getByRole('button', { name: /load more/i }));
    expect(screen.getAllByRole('listitem')).toHaveLength(10);
    expect(screen.queryByRole('button', { name: /load more/i })).not.toBeInTheDocument();
  });

  it('writes the chosen category to the url, and clears it for all', () => {
    render(<WorksList projects={many} categories={cats} />);
    fireEvent.change(screen.getByLabelText('Category'), { target: { value: 'Branding' } });
    expect(navigation.replace).toHaveBeenLastCalledWith('/works/?category=Branding', {
      scroll: false,
    });
    fireEvent.change(screen.getByLabelText('Category'), { target: { value: 'All' } });
    expect(navigation.replace).toHaveBeenLastCalledWith('/works/', { scroll: false });
  });

  it('filters from the url, case-insensitively', () => {
    navigation.params = new URLSearchParams('category=branding');
    render(<WorksList projects={many} categories={cats} />);
    expect(screen.getByLabelText('Category')).toHaveValue('Branding');
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
  });

  it('ignores unknown categories in the url', () => {
    navigation.params = new URLSearchParams('category=nope');
    render(<WorksList projects={many} categories={cats} />);
    expect(screen.getByLabelText('Category')).toHaveValue('All');
  });

  it('says so when a category has no works', () => {
    navigation.params = new URLSearchParams('category=Video');
    render(<WorksList projects={many} categories={cats} />);
    expect(screen.getByText('No works in this category yet.')).toBeInTheDocument();
  });

  it('works with the real projects', () => {
    render(<WorksList projects={projects} categories={getCategories()} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(Math.min(projects.length, 8));
  });
});

describe('home strip', () => {
  it('only uses images and links each one to its project', () => {
    getStripItems().forEach((item) => {
      expect(item.image).toBeTruthy();
      expect(item.alt).toBeTruthy();
      expect(item.href).toMatch(/^\/work\/[a-z0-9-]+\/$/);
    });
  });
});
