// Module ID: 19176
// Function ID: 19177
// Name: conjureDesignFeedbackStore
// Dependencies: [19, 2]
// Exports: enterConjureDesignFeedback, exitConjureDesignFeedback, getConjureDesignFeedback, useConjureDesignFeedback

// Module 19176 (conjureDesignFeedbackStore)
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

function emit() {
  const items = [...set];
  const iter = items[Symbol.iterator]();
  iter.next();
  if (iter !== undefined) {
    try {
      tmp2();
    } catch (err) {
    }
  }
}
function subscribeConjureDesignFeedback(arg0) {
  let closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
let react = react_mod;
let closure_1 = Object.freeze({ active: false });
let closure_2 = Object.freeze({ active: true });
const map = new Map();
const set = new Set();
let result = size.fileFinishedImporting("modules/conjure/design_feedback/conjureDesignFeedbackStore.tsx");

export function getConjureDesignFeedback(arg0) {
  let value = map.get(arg0);
  if (value == null) {
    value = closure_1;
  }
  return value;
}
export function enterConjureDesignFeedback(arg0) {
  const obj = map;
  if (!map.has(arg0)) {
    const result = obj.set(arg0, closure_2);
    emit();
  }
}
export function exitConjureDesignFeedback(arg0) {
  if (map.delete(arg0)) {
    emit();
  }
}
export { subscribeConjureDesignFeedback };
export function useConjureDesignFeedback(arg0) {
  let closure_0;
  react = arg0;
  const items = [arg0];
  const callback = react.useCallback(() => {
    let value;
    if (null == closure_0) {
      value = closure_1;
    } else {
      value = map.get(tmp);
      if (value == null) {
        value = closure_1;
      }
    }
    return value;
  }, items);
  return react.useSyncExternalStore(subscribeConjureDesignFeedback, callback, callback);
}
