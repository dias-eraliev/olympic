// Данные районов Уральска без зависимости от Google Maps
export interface DistrictData {
  id: string;
  name: string;
  value: number;
  coordinates?: { lat: number; lng: number };
}

export const uralskDistricts: DistrictData[] = [
  {
    id: 'center',
    name: 'Центральный',
    value: 89,
    coordinates: { lat: 51.2357, lng: 51.3661 }, // Центр Уральска
  },
  {
    id: 'north',
    name: 'Северный',
    value: 76,
    coordinates: { lat: 51.2500, lng: 51.3661 },
  },
  {
    id: 'south',
    name: 'Южный',
    value: 82,
    coordinates: { lat: 51.2200, lng: 51.3661 },
  },
  {
    id: 'east',
    name: 'Восточный',
    value: 67,
    coordinates: { lat: 51.2357, lng: 51.3900 },
  },
  {
    id: 'west',
    name: 'Западный',
    value: 74,
    coordinates: { lat: 51.2357, lng: 51.3400 },
  },
  {
    id: 'industrial',
    name: 'Промышленный',
    value: 58,
    coordinates: { lat: 51.2100, lng: 51.3800 },
  },
  {
    id: 'riverside',
    name: 'Прибрежный',
    value: 91,
    coordinates: { lat: 51.2450, lng: 51.3500 },
  },
];
