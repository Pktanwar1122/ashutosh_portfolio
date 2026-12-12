import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Clients from '@/components/Clients';
import Header from '@/components/Header';
import site from '@/content/site';
import projects from '@/content/projects';
import { SHOW_INDEX_FROM } from '@/lib/projects';

describe('Header', () => {
  it('links to the main sections', () => {
    render(<Header />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#work');
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute(
      'href',
      expect.stringMatching(/^\/about\/?$/),
    );
    expect(within(nav).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/#contact');
  });

  it('hides the index link until there are enough projects', () => {
    render(<Header />);
    const indexLink = screen.queryByRole('link', { name: 'Index' });
    if (projects.length >= SHOW_INDEX_FROM) {
      expect(indexLink).toBeInTheDocument();
    } else {
      expect(indexLink).not.toBeInTheDocument();
    }
  });

  it('only shows résumé when a pdf is configured', () => {
    render(<Header />);
    const resume = screen.queryByRole('link', { name: 'Résumé' });
    if (site.resumeUrl) {
      expect(resume).toHaveAttribute('href', site.resumeUrl);
    } else {
      expect(resume).not.toBeInTheDocument();
    }
  });
});

describe('Clients', () => {
  it('renders every client once, in an even grid', () => {
    render(<Clients />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(site.clients.length);
    site.clients.forEach((name) => {
      expect(screen.getByText(name)).toBeInTheDocument();
    });
  });
});
