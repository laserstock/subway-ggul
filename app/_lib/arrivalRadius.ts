/** Previous-stop pass radius used to start the backup arrival timer. */
export const PREVIOUS_STOP_METERS = 400;
/** Straight-line hop at or under this length uses the shorter backup wait. */
export const SHORT_HOP_METERS = 1300;
export const SHORT_BACKUP_MS = 100_000;
export const LONG_BACKUP_MS = 130_000;

/**
 * Arrival radius from the reported accuracy.
 * Good GPS/Wi-Fi stays at 300m. A vague cell fix (deep stations, river and mountain tunnels)
 * widens the radius so a 400m sideways jump still counts as arrival, capped at 650m.
 */
export function arrivalRadiusMeters(accuracy: number | null | undefined) {
  if (accuracy == null || !Number.isFinite(accuracy) || accuracy <= 100) return 300;
  return Math.max(450, Math.min(accuracy * 1.2, 650));
}

/** Backup wait after the stop before the destination was seen. */
export function backupDelayMs(previousToTargetMeters: number) {
  return previousToTargetMeters <= SHORT_HOP_METERS ? SHORT_BACKUP_MS : LONG_BACKUP_MS;
}
