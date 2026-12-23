import {fireEvent, render, screen, within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, expect, it} from 'vitest';
import App from '../App';

const EXPECTED_URLS = [
  'https://nirmalya-panigrahi.github.io/learn-inverse-geometry/',
  'https://nirmalya-panigrahi.github.io/learn-conic-section/',
  'https://nirmalya-panigrahi.github.io/learn-lattice-topology/',
  'https://nirmalya-panigrahi.github.io/learn-wave-optics/',
  'https://nirmalya-panigrahi.github.io/learn-advanced-mechanics/',
  'https://nirmalya-panigrahi.github.io/learn-celestial-projection/',
  'https://nirmalya-panigrahi.github.io/learn-phase-chemistry/',
  'https://nirmalya-panigrahi.github.io/learn-spectroscopy/',
  'https://nirmalya-panigrahi.github.io/learn-coordination-chem/',
];

describe('Olympiad Atlas integration tests', () => {
  it('renders the hero, all nine module URLs opening in the same tab, and the roadmap (Blue Pill)', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {level: 1, name: /visual intuition for olympiad/i}),
    ).toBeInTheDocument();

    const catalogSection = screen.getByRole('region', {name: /atlas modules/i});
    const moduleLinks = within(catalogSection).getAllByRole('link');
    expect(moduleLinks).toHaveLength(9);

    const renderedHrefs = moduleLinks.map((link) => link.getAttribute('href'));
    expect(renderedHrefs).toEqual(EXPECTED_URLS);

    for (const link of moduleLinks) {
      expect(link.getAttribute('target')).not.toBe('_blank');
    }

    const roadmapSection = screen.getByRole('region', {
      name: /curated olympiad exam roadmap/i,
    });
    expect(roadmapSection).toBeInTheDocument();
    const roadmapLinks = within(roadmapSection).getAllByRole('link');
    for (const link of roadmapLinks) {
      expect(link.getAttribute('target')).not.toBe('_blank');
    }
  });

  it('filters modules by track and search query, then recovers from empty state (Blue Pill)', async () => {
    const user = userEvent.setup();
    render(<App />);

    const filterGroup = screen.getByRole('group', {
      name: /filter modules by olympiad track/i,
    });

    await user.click(within(filterGroup).getByRole('button', {name: /mathematics/i}));
    expect(
      within(filterGroup).getByRole('button', {name: /mathematics/i}),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Showing 3 modules')).toBeInTheDocument();

    const searchInput = screen.getByRole('searchbox', {name: /search modules/i});
    await user.type(searchInput, 'lattice');
    expect(screen.getByText('Showing 1 module')).toBeInTheDocument();

    const clearBtn = screen.getByRole('button', {name: /clear search query/i});
    await user.click(clearBtn);
    expect(searchInput).toHaveValue('');
    expect(screen.getByText('Showing 3 modules')).toBeInTheDocument();

    await user.click(within(filterGroup).getByRole('button', {name: /chemistry/i}));
    expect(screen.getByText('Showing 3 modules')).toBeInTheDocument();
    const catalogSection = screen.getByRole('region', {name: /atlas modules/i});
    expect(
      within(catalogSection).getByRole('link', {name: /phase chemistry/i}),
    ).toBeInTheDocument();
    expect(
      within(catalogSection).getByRole('link', {name: /spectroscopy/i}),
    ).toBeInTheDocument();
    expect(
      within(catalogSection).getByRole('link', {name: /coordination chemistry/i}),
    ).toBeInTheDocument();

    await user.type(searchInput, 'quantum-nonexistent');
    expect(screen.getByText('Showing 0 modules')).toBeInTheDocument();
    expect(
      screen.getByText(/no modules match your current filter/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', {name: /reset filters/i}));
    expect(screen.getByText('Showing 9 modules')).toBeInTheDocument();
    expect(searchInput).toHaveValue('');
  });

  it('handles adversarial regex/script search strings safely without throwing (Red Pill)', () => {
    render(<App />);

    const searchInput = screen.getByRole('searchbox', {name: /search modules/i});
    fireEvent.change(searchInput, {
      target: {value: '[a-z]+<img src=x onerror=alert(1)>'},
    });

    expect(screen.getByText('Showing 0 modules')).toBeInTheDocument();
    expect(
      screen.getByText(/no modules match your current filter/i),
    ).toBeInTheDocument();
  });

  it('renders without the top header bar and includes astronomy under Physics (Blue Pill)', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.queryByRole('banner')).not.toBeInTheDocument();

    const filterGroup = screen.getByRole('group', {
      name: /filter modules by olympiad track/i,
    });
    expect(
      within(filterGroup).queryByRole('button', {name: /astronomy/i}),
    ).not.toBeInTheDocument();

    await user.click(within(filterGroup).getByRole('button', {name: /physics/i}));
    expect(screen.getByText('Showing 3 modules')).toBeInTheDocument();

    const catalogSection = screen.getByRole('region', {name: /atlas modules/i});
    expect(
      within(catalogSection).getByRole('link', {name: /celestial projection/i}),
    ).toBeInTheDocument();
  });

  it('renders an inline SVG fallback when a plate image fails to load (Red Pill)', () => {
    render(<App />);

    const waveOpticsImg = screen.getByAltText(/double-slit wave interference/i);
    fireEvent.error(waveOpticsImg);

    expect(
      screen.getByRole('img', {name: /double-slit wave interference/i}),
    ).toBeInTheDocument();
    expect(waveOpticsImg).not.toBeInTheDocument();
  });
});
