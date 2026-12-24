// Module ID: 15644
// Function ID: 15645
// Name: MonotonicClock
// Dependencies: [1372, 2]
// Exports: monotonicNowMs

// Module 15644 (MonotonicClock)
import clock from "clock" /* 1372 */;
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
