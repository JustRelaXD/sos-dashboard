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

export function phoneBackendUrl(): string {
  try {
    const stored = window.localStorage.getItem('sos-dashboard:phoneBackend');
    if (stored) return stored.replace(/\/$/, '');
  } catch {
    /* private mode */
  }
  const env = import.meta.env.VITE_SOS_BACKEND_URL;
  if (env) return String(env).replace(/\/$/, '');
  if (typeof location !== 'undefined' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    return 'http://localhost:5000';
  }
  return '';
}

export async function fetchPhoneStatus(): Promise<PhoneStatus | null> {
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
