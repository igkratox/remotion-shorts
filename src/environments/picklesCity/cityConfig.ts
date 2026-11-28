import type { V3 } from '../kit';

export const DEFAULT_CITY_NAME = 'PICKLES CITY';

export interface CityCameraPreset {
  id: string;
  label: string;
  category: 'overview' | 'exterior' | 'interior' | 'street';
  pos: V3;
  target: V3;
  fov: number;
}

export const CITY_CAMERAS: CityCameraPreset[] = [
  {
    id: 'aerial_hero',
    label: 'Cinematic Aerial View (Reference Angle)',
    category: 'overview',
    pos: [0, 68, 128],
    target: [0, 8, -18],
    fov: 50,
  },
  {
    id: 'top_down_map',
    label: 'Top-Down City Layout Map',
    category: 'overview',
    pos: [0, 235, 6],
    target: [0, 0, 0],
    fov: 52,
  },
  {
    id: 'town_center',
    label: 'Town Center Plaza & Pickles Statue',
    category: 'street',
    pos: [0, 12, 34],
    target: [0, 6, -12],
    fov: 52,
  },
  {
    id: 'mayor_office_ext',
    label: "Mayor's Office — Exterior",
    category: 'exterior',
    pos: [16, 18, -28],
    target: [0, 18, -68],
    fov: 54,
  },
  {
    id: 'mayor_office_int',
    label: "Mayor's Office — Interior (Lobby & Office)",
    category: 'interior',
    pos: [0, 6.2, -52],
    target: [0, 4.2, -72],
    fov: 58,
  },
  {
    id: 'police_ext',
    label: 'Police Station & Helipad — Exterior',
    category: 'exterior',
    pos: [-24, 15, 6],
    target: [-56, 6, -18],
    fov: 52,
  },
  {
    id: 'police_int',
    label: 'Police Station — Interior (Desk & Jail Cells)',
    category: 'interior',
    pos: [-42, 6.2, -10],
    target: [-62, 3.2, -20],
    fov: 58,
  },
  {
    id: 'hospital_ext',
    label: 'Hospital & Ambulances — Exterior',
    category: 'exterior',
    pos: [24, 15, 8],
    target: [56, 7, -18],
    fov: 52,
  },
  {
    id: 'hospital_int',
    label: 'Hospital — Interior (ER & Patient Rooms)',
    category: 'interior',
    pos: [41, 6.2, -10],
    target: [62, 3.2, -20],
    fov: 58,
  },
  {
    id: 'school_ext',
    label: 'School & Basketball Court — Exterior',
    category: 'exterior',
    pos: [-30, 14, 68],
    target: [-58, 6, 42],
    fov: 54,
  },
  {
    id: 'school_int',
    label: 'School — Interior (Classroom)',
    category: 'interior',
    pos: [-44, 6.2, 49],
    target: [-63, 3.2, 40],
    fov: 58,
  },
  {
    id: 'mall_market',
    label: 'Shopping Mall & Local RoMart Market',
    category: 'street',
    pos: [24, 18, 52],
    target: [58, 6, 36],
    fov: 54,
  },
  {
    id: 'prison_industrial',
    label: 'Prison & Industrial Zone',
    category: 'exterior',
    pos: [-68, 28, -14],
    target: [-106, 8, -50],
    fov: 54,
  },
  {
    id: 'park_residential',
    label: 'City Park, Lake & Residential District',
    category: 'exterior',
    pos: [18, 22, 118],
    target: [-16, 4, 78],
    fov: 54,
  },
  {
    id: 'fire_gas_airport',
    label: 'Airport, Helipad & Gas Station',
    category: 'exterior',
    pos: [66, 26, -24],
    target: [96, 6, -66],
    fov: 54,
  },
];
