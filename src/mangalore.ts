/**
 * Mangalore / SJEC (Vamanjoor) scenario.
 *
 * Coordinates are [lng, lat] (MapLibre order).  The SJEC patrol flies the
 * public roads around Vamanjoor, not the college grounds.  A phone SOS at
 * SJEC is still answered by that nearby drone.  Patiala stays in patiala.ts
 * and is unchanged.
 */

import type { PatialaScenario } from './patiala';

/** SJEC campus, Vamanjoor — 12.9108°N, 74.8987°E */
export const SJEC_COORDINATE: [number, number] = [74.89868, 12.91080];

export const mangaloreConfig: PatialaScenario = {
  version: 3,
  name: 'Mangalore',
  center: [74.8925, 12.9055],
  initialZoom: 13.4,
  bounds: {
    west: 74.82,
    east: 74.93,
    south: 12.85,
    north: 12.94,
  },
  drones: [
    { id: 'MLR-DRN-01', label: 'SJEC Watch', battery: 91, response: '1.4 min' },
    { id: 'MLR-DRN-02', label: 'Kadri Watch', battery: 84, response: '2.6 min' },
    { id: 'MLR-DRN-03', label: 'Pumpwell Sentinel', battery: 87, response: '2.3 min' },
    { id: 'MLR-DRN-04', label: 'Central Shield', battery: 80, response: '3.0 min' },
  ],
  stations: [
    { id: 'MLR-DST-01', name: 'Vamanjoor Post', coordinate: [74.8918, 12.9068] },
    { id: 'MLR-DST-02', name: 'Kadri Post', coordinate: [74.8568, 12.8894] },
    { id: 'MLR-DST-03', name: 'Pumpwell Post', coordinate: [74.8606, 12.8770] },
    { id: 'MLR-DST-04', name: 'Hampankatta Post', coordinate: [74.8426, 12.8706] },
  ],
  corridors: [
    {
      id: 'corridor-sjec',
      name: 'SJEC - Vamanjoor loop',
      droneId: 'MLR-DRN-01',
      stationId: 'MLR-DST-01',
      dangerZones: [
        { id: 'MLR-101', label: 'Vamanjoor road', coordinate: [74.8916, 12.9102], severity: 0.7, category: 'Road' },
        { id: 'MLR-102', label: 'SJEC approach road', coordinate: [74.8928, 12.9064], severity: 0.82, category: 'Road' },
        { id: 'MLR-103', label: 'Vamanjoor junction', coordinate: [74.8906, 12.9072], severity: 0.78, category: 'Junction' },
        { id: 'MLR-104', label: 'Bondel stretch', coordinate: [74.8848, 12.9012], severity: 0.64, category: 'Road' },
      ],
    },
    {
      id: 'corridor-kadri',
      name: 'Kadri - Nanthoor loop',
      droneId: 'MLR-DRN-02',
      stationId: 'MLR-DST-02',
      dangerZones: [
        { id: 'MLR-105', label: 'Kadri Park approach', coordinate: [74.8565, 12.8890], severity: 0.66, category: 'Recreation' },
        { id: 'MLR-106', label: 'Nanthoor junction', coordinate: [74.8520, 12.8955], severity: 0.72, category: 'Junction' },
        { id: 'MLR-107', label: 'Bejai church road', coordinate: [74.8412, 12.8868], severity: 0.6, category: 'Road' },
      ],
    },
    {
      id: 'corridor-pumpwell',
      name: 'Pumpwell - Kankanady loop',
      droneId: 'MLR-DRN-03',
      stationId: 'MLR-DST-03',
      dangerZones: [
        { id: 'MLR-108', label: 'Pumpwell circle', coordinate: [74.8608, 12.8772], severity: 0.8, category: 'Junction' },
        { id: 'MLR-109', label: 'Kankanady market', coordinate: [74.8550, 12.8705], severity: 0.76, category: 'Market' },
        { id: 'MLR-110', label: 'Valencia junction', coordinate: [74.8586, 12.8724], severity: 0.62, category: 'Junction' },
      ],
    },
    {
      id: 'corridor-central',
      name: 'Hampankatta - Central loop',
      droneId: 'MLR-DRN-04',
      stationId: 'MLR-DST-04',
      dangerZones: [
        { id: 'MLR-111', label: 'Hampankatta crowd', coordinate: [74.8422, 12.8708], severity: 0.86, category: 'Market' },
        { id: 'MLR-112', label: 'Mangalore Central forecourt', coordinate: [74.8428, 12.8636], severity: 0.84, category: 'Transit' },
        { id: 'MLR-113', label: 'KS Rao Road stretch', coordinate: [74.8448, 12.8674], severity: 0.7, category: 'Road' },
      ],
    },
  ],
  heatPoints: [
    [12.9102, 74.8916, 1],
    [12.9072, 74.8906, 0.82],
    [12.8890, 74.8565, 0.7],
    [12.8772, 74.8608, 0.78],
    [12.8708, 74.8422, 0.88],
    [12.8636, 74.8428, 0.74],
    [12.9012, 74.8848, 0.6],
  ],
  patrolPoints: [
    { id: 'MLR-PAT-01', name: 'SJEC approach road', coordinate: [74.8928, 12.9064], sequence: 1 },
    { id: 'MLR-PAT-02', name: 'Vamanjoor junction', coordinate: [74.8906, 12.9072], sequence: 2 },
    { id: 'MLR-PAT-03', name: 'Kadri Park', coordinate: [74.8565, 12.8890], sequence: 3 },
    { id: 'MLR-PAT-04', name: 'Pumpwell circle', coordinate: [74.8608, 12.8772], sequence: 4 },
    { id: 'MLR-PAT-05', name: 'Hampankatta', coordinate: [74.8422, 12.8708], sequence: 5 },
  ],
  // SOS pin sits on the SJEC campus, a few hundred metres off the station pad
  // so dispatch always flies to the caller instead of sitting on a waypoint.
  seededAlerts: [
    { id: 'SOS-SJEC', label: 'Phone SOS at SJEC, Vamanjoor', priority: 'Critical', status: 'Awaiting drone', coordinate: SJEC_COORDINATE, time: 'just now' },
    { id: 'SOS-VAM', label: 'Emergency call near Vamanjoor junction', priority: 'High', status: 'Awaiting drone', coordinate: [74.8902, 12.9066], time: '02:10 ago' },
    { id: 'SW-MLR', label: 'Safe Walk near Kadri Park', priority: 'Watch', status: 'Live escort', coordinate: [74.8560, 12.8884], time: '04:02 ago' },
  ],
  safeWalkUsers: [
    { id: 'SW-M1', name: 'Anjali', origin: [74.8998, 12.9122], destination: [74.8906, 12.9072] },
    { id: 'SW-M2', name: 'Diya', origin: [74.8560, 12.8910], destination: [74.8422, 12.8708] },
    { id: 'SW-M3', name: 'Nisha', origin: [74.8612, 12.8780], destination: [74.8550, 12.8705] },
  ],
};
