export interface TicketLock {
  id_ticket_nest: string;
  held_by: string;
  started_at: number;     // epoch ms
  last_heartbeat: number; // epoch ms
}

const LOCK_TTL_MS = 180000; // 3 minutes

function getActiveLocks(campaignId: number): TicketLock[] {
  const key = `ticket-locks-${campaignId}`;
  const raw = localStorage.getItem(key);
  let locks: TicketLock[] = [];
  
  if (raw) {
    try {
      locks = JSON.parse(raw);
    } catch (e) {
      locks = [];
    }
  }

  const now = Date.now();
  const validLocks = locks.filter(l => now - l.last_heartbeat <= LOCK_TTL_MS);

  if (validLocks.length !== locks.length) {
    localStorage.setItem(key, JSON.stringify(validLocks));
  }

  return validLocks;
}

export function getLocksForCampaign(campaignId: number): TicketLock[] {
  return getActiveLocks(campaignId);
}

let debugForceOffline = false;

export function setDebugForceOffline(value: boolean): void {
  debugForceOffline = value;
}

export function isDebugForceOffline(): boolean {
  return debugForceOffline;
}

export function tryAcquireLock(campaignId: number, idTicketNest: string): { ok: true; lock: TicketLock } | { ok: false; lock: TicketLock } {
  const locks = getActiveLocks(campaignId);
  const existingLock = locks.find(l => l.id_ticket_nest === idTicketNest);
  
  if (existingLock) {
    return { ok: false, lock: existingLock };
  }

  const newLock: TicketLock = {
    id_ticket_nest: idTicketNest,
    held_by: 'Usuario sin autenticar',
    started_at: Date.now(),
    last_heartbeat: Date.now(),
  };

  locks.push(newLock);
  localStorage.setItem(`ticket-locks-${campaignId}`, JSON.stringify(locks));
  
  return { ok: true, lock: newLock };
}

export function checkLockOwnership(
  campaignId: number,
  idTicketNest: string,
  expectedStartedAt: number
): { ok: true; lock: TicketLock } | { ok: false; lock: TicketLock } {
  const locks = getActiveLocks(campaignId);
  const current = locks.find(l => l.id_ticket_nest === idTicketNest);

  if (!current) {
    // El lock expiró (p. ej. corte de conexión) pero nadie más lo tomó todavía — nos lo re-adjudicamos
    // sin interrumpir al auditor.
    const renewed: TicketLock = {
      id_ticket_nest: idTicketNest,
      held_by: 'Usuario sin autenticar',
      started_at: Date.now(),
      last_heartbeat: Date.now(),
    };
    locks.push(renewed);
    localStorage.setItem(`ticket-locks-${campaignId}`, JSON.stringify(locks));
    return { ok: true, lock: renewed };
  }

  if (current.started_at === expectedStartedAt) {
    return { ok: true, lock: current }; // sigue siendo el mismo lock que adquirimos nosotros
  }

  return { ok: false, lock: current }; // existe un lock DISTINTO — alguien más lo tomó de verdad
}

export function sendHeartbeat(campaignId: number, idTicketNest: string): { ok: true } | { ok: false } {
  if (debugForceOffline) {
    return { ok: false };
  }

  const locks = getActiveLocks(campaignId);
  const lockIndex = locks.findIndex(l => l.id_ticket_nest === idTicketNest);
  
  if (lockIndex === -1) {
    return { ok: false };
  }
  
  locks[lockIndex].last_heartbeat = Date.now();
  localStorage.setItem(`ticket-locks-${campaignId}`, JSON.stringify(locks));
  
  return { ok: true };
}

export function releaseLock(campaignId: number, idTicketNest: string): void {
  const key = `ticket-locks-${campaignId}`;
  const raw = localStorage.getItem(key);
  if (!raw) return;
  
  try {
    const locks: TicketLock[] = JSON.parse(raw);
    const filteredLocks = locks.filter(l => l.id_ticket_nest !== idTicketNest);
    localStorage.setItem(key, JSON.stringify(filteredLocks));
  } catch (e) {
    // Ignore errors
  }
}
