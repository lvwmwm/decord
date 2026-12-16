// Module ID: 15382
// Function ID: 15383
// Name: MonotonicClock
// Dependencies: [1371, 2]
// Exports: monotonicNowMs

// Module 15382 (MonotonicClock)
import clock from "clock" /* 1371 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/monotonic_clock/MonotonicClock.native.tsx");

export function monotonicNowMs() {
  const obj = clock;
  let monotonicNowMsResult = obj.monotonicNowMs();
  if (monotonicNowMsResult == null) {
    const _performance = performance;
    monotonicNowMsResult = performance.now();
  }
  return monotonicNowMsResult;
}
