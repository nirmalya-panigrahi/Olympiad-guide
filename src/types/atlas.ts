export enum OlympiadTrack {
  Physics = 'Physics',
  Mathematics = 'Mathematics',
  Chemistry = 'Chemistry',
}

export type TrackFilter = 'all' | OlympiadTrack;

export type PlateFallbackKey =
  | 'hero'
  | 'wave-optics'
  | 'advanced-mechanics'
  | 'celestial-projection'
  | 'inverse-geometry'
  | 'conic-section'
  | 'lattice-topology'
  | 'phase-chemistry'
  | 'spectroscopy'
  | 'coordination-chem';

export interface OlympiadModule {
  id: string;
  plateNumber: string;
  title: string;
  shortTitle: string;
  track: OlympiadTrack;
  url: string;
  summary: string;
  exams: string;
  focusNotation: string;
  keywords: readonly string[];
  imageSrc: string;
  imageAlt: string;
  imageClassName?: string;
  fallbackKey: PlateFallbackKey;
}

export interface RoadmapStage {
  order: string;
  level: string;
  title: string;
  description: string;
  moduleIds: readonly string[];
}

export interface RoadmapTrack {
  track: OlympiadTrack;
  competition: string;
  sequence: string;
  summary: string;
  stages: readonly RoadmapStage[];
}
