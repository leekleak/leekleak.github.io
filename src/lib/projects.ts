import type { ImageMetadata } from 'astro';
import battery from '../assets/projects/battery-archaeologist.png';
import knot from '../assets/projects/knot-connect.png';
import meteo from '../assets/projects/kvaesitso-meteolt.png';
import melomys from '../assets/projects/melomys.png';
import shroom from '../assets/projects/shroom.png';
import tempoh from '../assets/projects/tempoh.png';
import traffic from '../assets/projects/traffic-light.png';

export interface Project {
  title: string;
  description: string;
  time: string;
  link: string;
  image: ImageMetadata;
}

export const software: Project[] = [
  {
    title: 'Traffic Light',
    description: 'Network monitor',
    time: 'October 2025 - Current',
    link: 'https://github.com/leekleak/traffic-light',
    image: traffic,
  },
  {
    title: 'Knot Connect',
    description: 'KDE Connect client',
    time: 'July 2026 - September 2026',
    link: 'https://github.com/leekleak/kdeconnect-android',
    image: knot,
  },
  {
    title: 'Kvaesitso MeteoLT',
    description: 'Weather client plugin',
    time: 'September 2024',
    link: 'https://github.com/leekleak/KvaesitsoMeteoLT',
    image: meteo,
  },
  {
    title: 'Battery Archaeologist',
    description: 'Battery usage analysis',
    time: 'October 2026 - Current',
    link: 'https://github.com/leekleak/battery-archaeologist',
    image: battery,
  },
];

export const games: Project[] = [
  {
    title: 'Melomys',
    description: 'Travel the underground wastes in search of hope',
    time: 'May 2025 - September 2025',
    link: 'https://tintotint.itch.io/melomys',
    image: melomys,
  },
  {
    title: 'Shroom Troop',
    description: 'Retake your home by cleansing the caves of the parasitic perli',
    time: 'November 2024 - December 2024',
    link: 'https://tintotint.itch.io/shroom-troop',
    image: shroom,
  },
  {
    title: 'Tempoh 3D',
    description: "Think you're fast? Well not fast enough",
    time: 'September 2023 - October 2023',
    link: 'https://tintotint.itch.io/tempoh-3d',
    image: tempoh,
  },
];
