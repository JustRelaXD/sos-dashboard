/** Phone SOS Flask backend (rescue-sos-system). Empty URL disables polling. */

export type PhoneLocation = {
  latitude: number;
  longitude: number;
  updated_at?: string;
};

export type PhoneSosEvent = {
  id?: string;
  user_id: string;
  display_name?: string;
  trigger?: string;
  latitude: number;
  longitude: number;
  dispatched_drone?: string;
  timestamp?: string;
};

export type PhoneMission = {
  user_id: string;
  display_name?: string;
  drone_id?: string;
  status?: string;
  event_id?: string;
  current_location?: PhoneLocation;
};

export type PhoneStatus = {
  drones?: Array<{ id: string; status: string }>;
  recent_sos_events?: PhoneSosEvent[];
  active_missions?: PhoneMission[];
};

const FALLBACK_SOS_BACKEND = 'https://safeskies.eu1.netbird.services';
let runtimeBackend = '';

export function phoneBackendUrl(): string {
  try {
    const stored = window.localStorage.getItem('sos-dashboard:phoneBackend');
    if (stored) return stored.replace(/\/$/, '');
  } catch {
    /* private mode */
  }
  const env = import.meta.env.VITE_SOS_BACKEND_URL;
  if (env) return String(env).replace(/\/$/, '');
  if (runtimeBackend) return runtimeBackend;
  if (typeof location !== 'undefined' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    return 'http://localhost:5000';
  }
  return FALLBACK_SOS_BACKEND;
}

async function loadRuntimeBackend() {
  if (runtimeBackend || import.meta.env.VITE_SOS_BACKEND_URL) return;
  try {
    const response = await fetch('/api/sos-backend');
    if (!response.ok) return;
    const data = await response.json() as { url?: string };
    if (data.url) runtimeBackend = String(data.url).replace(/\/$/, '');
  } catch {
    /* vite-only local has no API process */
  }
}

export async function fetchPhoneStatus(): Promise<PhoneStatus | null> {
  await loadRuntimeBackend();
  const base = phoneBackendUrl();
  if (!base) return null;
  try {
    const response = await fetch(`${base}/status`);
    if (!response.ok) return null;
    return await response.json() as PhoneStatus;
  } catch {
    return null;
  }
}

export function resolvePhoneSos(userId: string) {
  const base = phoneBackendUrl();
  if (!base || !userId) return;
  fetch(`${base}/sos/resolve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId })
  }).catch(() => { /* best-effort */ });
}
