import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
vi.mock('next/navigation', () => ({ usePathname: () => '/' }));

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Headline from '@/components/Headline';
import ProjectIndex from '@/components/ProjectIndex';
import RollingText from '@/components/RollingText';
import site from '@/content/site';
import { getIndexRows } from '@/lib/projects';

// jsdom has no matchMedia; pretend there is a mouse unless a test says otherwise
function mockPointer(fine) {
  window.matchMedia = vi.fn((query) => {
    return { matches: query.includes('pointer: fine') ? fine : false, media: query };
  });
}

afterEach(() => {
  delete window.matchMedia;
});

describe('RollingText', () => {
  it('reads as one word to assistive tech, with the letters hidden', () => {
    const { container } = render(
      <a href="/profile/">
        <RollingText>Profile</RollingText>
      </a>,
    );
    expect(screen.getByRole('link', { name: 'Profile' })).toBeInTheDocument();
    const letters = container.querySelector('.rolling');
    expect(letters).toHaveAttribute('aria-hidden', 'true');
    expect(letters.children).toHaveLength('Profile'.length);
  });
});

describe('Header', () => {
  it('links to profile and contact, and shows where ashutosh is based', () => {
    render(<Header />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Profile' })).toHaveAttribute(
      'href',
      expect.stringMatching(/^\/profile\/?$/),
    );
    expect(within(nav).getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      expect.stringMatching(/^\/contact\/?$/),
    );
    expect(within(nav).getByText(`Based in ${site.city}`)).toBeInTheDocument();
  });
});

describe('Headline', () => {
  it('highlights words wrapped in stars', () => {
    render(<Headline lines={['Directing', '& *Culture*']} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Directing& Culture');
    expect(screen.getByText('Culture').tagName).toBe('MARK');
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

describe('ProjectIndex', () => {
  const rows = getIndexRows();

  it('links each case study and lists other clients as plain rows', () => {
    render(<ProjectIndex rows={rows} />);
    const list = screen.getByRole('list', { name: 'Projects' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(rows.length);
    expect(within(list).getAllByRole('link')).toHaveLength(rows.filter((row) => row.href).length);
  });

  it('shows the preview on a mouse hover and hides it when the pointer leaves', () => {
    mockPointer(true);
    const { container } = render(<ProjectIndex rows={rows} />);
    const card = container.querySelector('[aria-hidden="true"].fixed > div');
    expect(card).toHaveClass('opacity-0');

    fireEvent.pointerEnter(screen.getByRole('link', { name: /Weave the Future/ }));
    expect(card).toHaveClass('opacity-100');

    fireEvent.pointerLeave(screen.getByRole('list', { name: 'Projects' }));
    expect(card).toHaveClass('opacity-0');
  });

  it('never shows the preview on touch screens', () => {
    mockPointer(false);
    const { container } = render(<ProjectIndex rows={rows} />);
    fireEvent.pointerEnter(screen.getByRole('link', { name: /Weave the Future/ }));
    expect(container.querySelector('[aria-hidden="true"].fixed > div')).toHaveClass('opacity-0');
  });
});
