// Module ID: 1735
// Function ID: 1736
// Name: setupQueueMicrotask
// Dependencies: []
// Exports: setupQueueMicrotask

// Module 1735 (setupQueueMicrotask)
let tmp2;
const items = [{ code: "(function setupQueueMicrotask_Pnpm_queueMicrotaskPolyfillTs1(){globalThis.queueMicrotask=globalThis.HermesInternal.enqueueJob;})" }];
[tmp2] = items;
function setupQueueMicrotask() {
  globalThis.queueMicrotask = HermesInternal.enqueueJob;
}
setupQueueMicrotask.__workletHash = 10179751347972;
setupQueueMicrotask.__initData = tmp2;

export { setupQueueMicrotask };
