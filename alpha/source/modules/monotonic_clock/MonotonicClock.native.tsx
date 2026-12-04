// Module ID: 15057
// Function ID: 15058
// Name: MonotonicClock
// Dependencies: [1370, 2]
// Exports: monotonicNowMs

// Module 15057 (MonotonicClock)
import clock from "clock" /* 1370 */;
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
