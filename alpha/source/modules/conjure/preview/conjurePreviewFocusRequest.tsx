// Module ID: 15715
// Function ID: 15716
// Name: conjurePreviewFocusRequest
// Dependencies: [2]
// Exports: readPreviewFocusRequest

// Module 15715 (conjurePreviewFocusRequest)
import size from "module_2" /* 2 */;

function readCalls(calls) {
  calls = calls.calls;
  if ("cdp" !== calls.action) {
    calls = [];
  } else {
    const _Array = Array;
  }
  return calls;
}
let c0 = "Relay.setFocus";
let closure_1 = { method: "Runtime.evaluate", params: { expression: "document.hasFocus()", returnByValue: true } };
const result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewFocusRequest.tsx");

export function readPreviewFocusRequest(steps) {
  let obj3;
  steps = steps.steps;
  const flatMapResult = steps.flatMap(readCalls);
  const found = flatMapResult.find((method) => {
    method = undefined;
    if (method != null) {
      method = method.method;
    }
    return method === closure_1_0;
  });
  if (null == found) {
    return { focused: null, request: steps };
  } else {
    const steps1 = steps.steps;
    const params = found.params;
    let focused;
    const mapped = steps1.map((action) => {
      let items;
      let tmp = action;
      if ("cdp" === action.action) {
        const obj = {
          calls: items.map((item) => {
              let tmp = item;
              let method;
              if (item != null) {
                method = tmp.method;
              }
              if (method === closure_1_0) {
                tmp = closure_1_1;
              }
              return tmp;
            })
        };
        const merged = Object.assign(action);
        const calls = action.calls;
        if ("cdp" !== action.action) {
          items = [];
        } else {
          const _Array = Array;
          items = calls;
        }
        tmp = obj;
      }
      return tmp;
    });
    if (params != null) {
      focused = params.focused;
    }
    let obj = { focused: true === focused, request: obj3 };
    obj3 = { steps: mapped };
    let merged = Object.assign(steps);
    return obj;
  }
}
