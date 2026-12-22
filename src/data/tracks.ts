import type { TrackMeta } from '../types/biology';

export const TRACKS: TrackMeta[] = [
  {
    id: 'track-1-human',
    order: 1,
    title: 'The Complete Human Machine (Top-to-Bottom)',
    subtitle: 'Covers ALL Human Biology across SEBA Ch 6, 7, 8, and 9 in body order — brain to heredity.',
    chapters: 'SEBA Ch 6, 7, 8, 9',
    badge: '8 Interactive Labs • Male/Female Toggle',
    locked: false,
    totalStations: 8,
    accentColor: '#38BDF8',
    iconName: 'activity'
  },
  {
    id: 'track-2-plant',
    order: 2,
    title: 'The Complete Plant Machine (Roots-to-Fruit)',
    subtitle: 'Covers Photosynthesis, Stomata, Xylem/Phloem, Tropisms, Hormones & Flowers across Ch 6, 7, 8.',
    chapters: 'SEBA Ch 6, 7, 8',
    badge: 'Coming in Build 2',
    locked: true,
    totalStations: 6,
    accentColor: '#22C55E',
    iconName: 'sprout'
  },
  {
    id: 'track-3-genetics',
    order: 3,
    title: 'Microbes, Asexual, Mendel & Evolution',
    subtitle: 'Covers Amoeba nutrition, Asexual reproduction, Mendel’s crosses & Evolution across Ch 6, 8, 9.',
    chapters: 'SEBA Ch 6, 8, 9',
    badge: 'Coming in Build 3',
    locked: true,
    totalStations: 6,
    accentColor: '#F59E0B',
    iconName: 'dna'
  },
  {
    id: 'track-4-earth',
    order: 4,
    title: 'Planet Earth: Environment & Resources',
    subtitle: 'Covers Food Chains, Ozone Layer, Waste Management & Natural Resources across Ch 15 & Ch 16.',
    chapters: 'SEBA Ch 15, 16',
    badge: 'Coming in Build 4',
    locked: true,
    totalStations: 5,
    accentColor: '#A855F7',
    iconName: 'globe'
  }
];
