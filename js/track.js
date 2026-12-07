// Tiny analytics queue with no dependencies, so any module can call track() without import cycles.
// cloud.js drains the queue and sends it to the database (only when accounts are enabled).
const queue = [];
let listener = null;

export function track(type, data = {}) {
  queue.push({ type, data, at: new Date().toISOString() });
  if (queue.length > 500) queue.splice(0, queue.length - 500);
  listener?.();
}
export function drainEvents() { return queue.splice(0, queue.length); }
export function requeue(evts) { queue.unshift(...evts); }
export function onTrack(fn) { listener = fn; }

// Storage-change notification (settings.js calls this on every save; cloud.js schedules a sync).
let writeListener = null;
export function notifyWrite() { writeListener?.(); }
export function onWrite(fn) { writeListener = fn; }
