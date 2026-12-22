import {OlympiadTrack, type RoadmapTrack} from '../types/atlas';

export const ROADMAP_TRACKS: readonly RoadmapTrack[] = [
  {
    track: OlympiadTrack.Physics,
    competition: 'Physics & Astronomy Olympiad',
    sequence: 'NSEP / NSEA → INPhO / INAO → IPhO / IOAA',
    summary:
      'Progress from physical intuition about phase and conservation laws to multi-body dynamics, precision optics, and spherical sky geometry.',
    stages: [
      {
        order: '01',
        level: 'Qualifier Foundation',
        title: 'Wavefronts & Optical Superposition',
        description:
          'Anchor path-difference geometry, coherent interference conditions, and thin-film phase reversals before attempting multi-slit proofs.',
        moduleIds: ['wave-optics'],
      },
      {
        order: '02',
        level: 'National & International',
        title: 'Analytical & Coupled Dynamics',
        description:
          'Move beyond Newtonian force diagrams into generalized coordinates, small-oscillation modes, and phase-space reasoning.',
        moduleIds: ['advanced-mechanics'],
      },
      {
        order: '03',
        level: 'Astrophysics & Sky Mapping',
        title: 'Spherical Coordinates & Celestial Projection',
        description:
          'Translate effortlessly between horizon, equatorial, and ecliptic frames, including circumpolar limits, solstice altitudes, and stereographic sky maps.',
        moduleIds: ['celestial-projection'],
      },
    ],
  },
  {
    track: OlympiadTrack.Mathematics,
    competition: 'Mathematics Olympiad',
    sequence: 'IOQM → RMO → INMO → IMO',
    summary:
      'Replace fragile coordinate bashing with projective insight, reflection symmetry, and circle-preserving transformations.',
    stages: [
      {
        order: '01',
        level: 'Regional & National',
        title: 'Loci, Reflection & Eccentricity',
        description:
          'Internalize synthetic definitions of ellipses, parabolas, and hyperbolas along with tangent and optical-focus theorems.',
        moduleIds: ['conic-section'],
      },
      {
        order: '02',
        level: 'National & International',
        title: 'Circle Inversion & Orthogonality',
        description:
          'Turn daunting tangency chains and cyclic configurations into elementary collinearities and parallel lines using inversion.',
        moduleIds: ['inverse-geometry'],
      },
    ],
  },
];
