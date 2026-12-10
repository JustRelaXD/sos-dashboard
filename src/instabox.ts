/**
 * Instabox sandbox scenario (Strasbourg host).
 *
 * Redroid has no GPS — the Android app posts this pin when location is
 * missing.  Patrol stays a few hundred metres off the SOS pin so dispatch
 * actually flies.  Patiala and Mangalore are unchanged.
 */

import type { PatialaScenario } from './patiala';

/** Instabox host geo (Place Kleber / Strasbourg city centre). [lng, lat] */
export const INSTABOX_COORDINATE: [number, number] = [7.7455, 48.5839];

export const instaboxConfig: PatialaScenario = {
  version: 1,
  name: 'Instabox',
  country: 'France',
  center: INSTABOX_COORDINATE,
  initialZoom: 14.2,
  bounds: {
    west: 7.72,
    east: 7.78,
    south: 48.56,
    north: 48.61,
  },
  drones: [
    { id: 'IBX-DRN-01', label: 'Sandbox Watch', battery: 93, response: '1.2 min' },
    { id: 'IBX-DRN-02', label: 'Cathedral Watch', battery: 86, response: '2.1 min' },
    { id: 'IBX-DRN-03', label: 'Station Sentinel', battery: 88, response: '2.4 min' },
    { id: 'IBX-DRN-04', label: 'Krutenau Shield', battery: 81, response: '2.8 min' },
  ],
  stations: [
    { id: 'IBX-DST-01', name: 'Sandbox Post', coordinate: [7.7428, 48.5824] },
    { id: 'IBX-DST-02', name: 'Cathedral Post', coordinate: [7.7506, 48.5818] },
    { id: 'IBX-DST-03', name: 'Station Post', coordinate: [7.7348, 48.5850] },
    { id: 'IBX-DST-04', name: 'Krutenau Post', coordinate: [7.7550, 48.5790] },
  ],
  corridors: [
    {
      id: 'corridor-sandbox',
      name: 'Sandbox - Kleber loop',
      droneId: 'IBX-DRN-01',
      stationId: 'IBX-DST-01',
      dangerZones: [
        { id: 'IBX-101', label: 'Petite France lanes', coordinate: [7.7412, 48.5806], severity: 0.72, category: 'Walkway' },
        { id: 'IBX-102', label: 'Rue des Grandes Arcades', coordinate: [7.7478, 48.5826], severity: 0.68, category: 'Road' },
        { id: 'IBX-103', label: 'Ill river walk', coordinate: [7.7404, 48.5834], severity: 0.6, category: 'Walkway' },
      ],
    },
    {
      id: 'corridor-cathedral',
      name: 'Cathedral - Rohan loop',
      droneId: 'IBX-DRN-02',
      stationId: 'IBX-DST-02',
      dangerZones: [
        { id: 'IBX-104', label: 'Cathedral square', coordinate: [7.7508, 48.5819], severity: 0.8, category: 'Market' },
        { id: 'IBX-105', label: 'Rohan Palace court', coordinate: [7.7526, 48.5806], severity: 0.66, category: 'Recreation' },
        { id: 'IBX-106', label: 'Gutenberg place', coordinate: [7.7488, 48.5808], severity: 0.7, category: 'Junction' },
      ],
    },
    {
      id: 'corridor-station',
      name: 'Station - Les Halles loop',
      droneId: 'IBX-DRN-03',
      stationId: 'IBX-DST-03',
      dangerZones: [
        { id: 'IBX-107', label: 'Gare forecourt', coordinate: [7.7348, 48.5850], severity: 0.84, category: 'Transit' },
        { id: 'IBX-108', label: 'Les Halles approach', coordinate: [7.7422, 48.5858], severity: 0.74, category: 'Market' },
        { id: 'IBX-109', label: 'Faubourg-de-Saverne', coordinate: [7.7386, 48.5872], severity: 0.62, category: 'Road' },
      ],
    },
    {
      id: 'corridor-krutenau',
      name: 'Krutenau - University loop',
      droneId: 'IBX-DRN-04',
      stationId: 'IBX-DST-04',
      dangerZones: [
        { id: 'IBX-110', label: 'Krutenau night streets', coordinate: [7.7550, 48.5790], severity: 0.78, category: 'Residential' },
        { id: 'IBX-111', label: 'University campus edge', coordinate: [7.7680, 48.5805], severity: 0.64, category: 'Campus' },
        { id: 'IBX-112', label: 'Neudorf crossing', coordinate: [7.7555, 48.5728], severity: 0.6, category: 'Junction' },
      ],
    },
  ],
  heatPoints: [
    [48.5806, 7.7412, 0.86],
    [48.5819, 7.7508, 0.8],
    [48.5850, 7.7348, 0.9],
    [48.5790, 7.7550, 0.72],
    [48.5858, 7.7422, 0.7],
    [48.5826, 7.7478, 0.64],
  ],
  patrolPoints: [
    { id: 'IBX-PAT-01', name: 'Sandbox post', coordinate: [7.7428, 48.5824], sequence: 1 },
    { id: 'IBX-PAT-02', name: 'Cathedral square', coordinate: [7.7508, 48.5819], sequence: 2 },
    { id: 'IBX-PAT-03', name: 'Gare forecourt', coordinate: [7.7348, 48.5850], sequence: 3 },
    { id: 'IBX-PAT-04', name: 'Krutenau', coordinate: [7.7550, 48.5790], sequence: 4 },
  ],
  seededAlerts: [
    { id: 'SOS-IBX', label: 'Phone SOS from Instabox sandbox', priority: 'Critical', status: 'Awaiting drone', coordinate: INSTABOX_COORDINATE, time: 'just now' },
    { id: 'SOS-CAT', label: 'Emergency call near Cathedral square', priority: 'High', status: 'Awaiting drone', coordinate: [7.7502, 48.5814], time: '01:40 ago' },
    { id: 'SW-IBX', label: 'Safe Walk near Petite France', priority: 'Watch', status: 'Live escort', coordinate: [7.7416, 48.5808], time: '03:20 ago' },
  ],
  safeWalkUsers: [
    { id: 'SW-I1', name: 'Lea', origin: [7.7462, 48.5844], destination: [7.7508, 48.5819] },
    { id: 'SW-I2', name: 'Nora', origin: [7.7348, 48.5850], destination: [7.7428, 48.5824] },
    { id: 'SW-I3', name: 'Maya', origin: [7.7550, 48.5790], destination: [7.7508, 48.5819] },
  ],
};
