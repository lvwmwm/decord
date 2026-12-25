// Module ID: 15550
// Function ID: 15551
// Name: conjurePreviewControlRequests
// Dependencies: [2]
// Exports: beginConjureControlRequest, stopConjureControlRequest

// Module 15550 (conjurePreviewControlRequests)
import size from "module_2" /* 2 */;

let items;
let obj2;
let map = new Map();
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewControlRequests.tsx");
let obj = { status: "completed", response: obj2 };
obj2 = { ok: false, results: items };
items = [{ action: "cdp", ok: false, code: "blocked", message: "stopped by the user", ms: 0 }];

export const STOPPED_CONTROL_ACK = obj;
export function beginConjureControlRequest(arg0) {
  let closure_0;
  map = arg0;
  const abortController = new AbortController();
  const result = map.set(arg0, abortController);
  let obj = {
    signal: abortController.signal,
    isStopped() {
      return abortController.signal.aborted;
    },
    finish() {
      const obj = map;
      const tmp = closure_0;
      if (map.get(closure_0) === abortController) {
        obj.delete(tmp);
      }
    }
  };
  return obj;
}
export function stopConjureControlRequest(id) {
  const value = map.get(id);
  const obj = map;
  if (value != null) {
    value.abort();
  }
  return obj.delete(id);
}
