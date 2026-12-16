import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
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
  it('shows every project, then filters by category', () => {
    render(<WorksList projects={projects} categories={getCategories()} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(projects.length);

    const category = getCategories()[0];
    fireEvent.change(screen.getByLabelText('Category'), { target: { value: category } });
    const expected = projects.filter((project) => project.category === category);
    expect(screen.getAllByRole('listitem')).toHaveLength(expected.length);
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
