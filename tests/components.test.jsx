import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
vi.mock('next/navigation', () => ({ usePathname: () => '/' }));

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Headline from '@/components/Headline';
import ProjectIndex from '@/components/ProjectIndex';
import RollingText from '@/components/RollingText';
import Gallery from '@/components/Gallery';
import Stats from '@/components/Stats';
import VideoLoop from '@/components/VideoLoop';
import ContactForm from '@/components/ContactForm';
import { buildMailto, enquiryEmail } from '@/lib/mailto';
import projects from '@/content/projects';
import site from '@/content/site';
import { getIndexRows } from '@/lib/projects';

// jsdom has no matchMedia; pretend there is a mouse unless a test says otherwise
function mockPointer(fine) {
  window.matchMedia = vi.fn((query) => {
    return { matches: query.includes('pointer: fine') ? fine : false, media: query };
  });
}

// jsdom has no IntersectionObserver either; a stub that never fires is enough here
class IntersectionObserverStub {
  observe() {}
  disconnect() {}
}

afterEach(() => {
  delete window.matchMedia;
  delete window.IntersectionObserver;
});

function mockBrowser() {
  window.matchMedia = vi.fn((query) => ({ matches: false, media: query }));
  window.IntersectionObserver = IntersectionObserverStub;
}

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
    expect(screen.getByRole('link', { name: /^Email/ })).toHaveAttribute(
      'href',
      `mailto:${site.email}`,
    );
    site.socials.forEach((social) => {
      const link = screen.getByRole('link', { name: new RegExp(`^${social.label}`) });
      expect(link).toHaveAttribute('href', social.href);
      expect(link).toHaveAttribute('target', '_blank');
    });
  });
});

describe('ProjectIndex', () => {
  const rows = getIndexRows();

  it('links every case study', () => {
    render(<ProjectIndex rows={rows} />);
    const list = screen.getByRole('list', { name: 'Projects' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(rows.length);
    expect(within(list).getAllByRole('link')).toHaveLength(rows.length);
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

describe('Gallery', () => {
  const project = projects.find((item) => item.slug === 'seven-burgers');

  it('renders every row and opens photos in a lightbox that arrows step through', () => {
    mockBrowser();
    render(<Gallery title={project.title} rows={project.gallery} />);
    const photos = project.gallery.flat();

    fireEvent.click(screen.getByRole('button', { name: `Enlarge: ${photos[0].alt}` }));
    const dialog = screen.getByRole('dialog', { name: photos[0].alt });
    expect(within(dialog).getByText(`1 / ${photos.length}`)).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: 'Close' })).toHaveFocus();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByRole('dialog', { name: photos[1].alt })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(screen.getByRole('dialog', { name: photos[photos.length - 1].alt })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('VideoLoop', () => {
  it('starts muted and toggles sound with a pressed button', () => {
    mockBrowser();
    window.HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve());
    const { container } = render(<VideoLoop src="/media/test/clip" label="Test clip" />);
    const video = container.querySelector('video');
    expect(video.muted).toBe(true);
    expect(video).toHaveAttribute('preload', 'none');

    const button = screen.getByRole('button', { name: 'Turn sound on: Test clip' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(button);
    expect(video.muted).toBe(false);
    expect(screen.getByRole('button', { name: 'Turn sound off: Test clip' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('has no sound button for silent clips', () => {
    mockBrowser();
    render(<VideoLoop src="/media/test/clip" label="Silent clip" audio={false} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

describe('Stats', () => {
  it('shows each figure with its label and highlights the last', () => {
    const stats = projects.find((item) => item.slug === 'weave-the-future').stats;
    render(<Stats items={stats} />);
    stats.forEach((stat) => expect(screen.getByText(stat.label)).toBeInTheDocument());
    expect(screen.getByText('2.8M+')).toHaveClass('highlight');
    expect(screen.getByText('2M+')).not.toHaveClass('highlight');
  });
});

describe('ContactForm', () => {
  it('flags empty fields instead of opening the mail app', () => {
    render(<ContactForm to="someone@example.com" />);
    fireEvent.click(screen.getByRole('button', { name: 'Submit Now' }));
    expect(screen.getAllByRole('alert')).toHaveLength(3);
    expect(screen.getByLabelText('Full Name')).toHaveAttribute('aria-invalid', 'true');
  });

  it('writes the enquiry into a mailto link addressed to ashutosh', () => {
    expect(
      buildMailto(
        'someone@example.com',
        enquiryEmail({ name: 'Riya', email: 'r@x.in', message: 'Hi & hello' }),
      ),
    ).toBe(
      'mailto:someone@example.com?subject=Portfolio%20enquiry%20from%20Riya&body=Hi%20%26%20hello%0A%0ARiya%0Ar%40x.in',
    );
  });
});
