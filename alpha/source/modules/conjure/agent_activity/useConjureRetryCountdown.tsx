// Module ID: 19430
// Function ID: 19431
// Name: useConjureRetryCountdown
// Dependencies: [32, 19, 2]
// Exports: default

// Module 19430 (useConjureRetryCountdown)
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_0;

let result = size.fileFinishedImporting("modules/conjure/agent_activity/useConjureRetryCountdown.tsx");

export default function useConjureRetryCountdown(retryAt) {
  let closure_1;
  let first;
  retryAt = undefined;
  if (retryAt != null) {
    retryAt = retryAt.retryAt;
  }
  if (retryAt == null) {
    retryAt = null;
  }
  [first, closure_1] = react.useState(() => performance.now());
  const items = [retryAt];
  const layoutEffect = react.useLayoutEffect(() => {
    if (null != closure_0) {
      closure_0 = null;
      function tick() {
        const nowResult = performance.now();
        tick(nowResult);
        const diff = retryAt - nowResult;
        if (diff > 0) {
          let num = 1000;
          const result = diff % 1000;
          const _setTimeout = setTimeout;
          const tmp5 = tick;
          if (0 !== result) {
            num = result;
          }
          closure_0 = _setTimeout(tmp5, num);
        }
      }
      const _performance = performance;
      let nowResult = performance.now();
      let tmp5 = tick(nowResult);
      let diff = tmp - nowResult;
      let num = 0;
      if (diff > 0) {
        let num2 = 1000;
        let result = diff % 1000;
        let _setTimeout = setTimeout;
        if (0 !== result) {
          num2 = result;
        }
        closure_0 = _setTimeout(tick, num2);
      }
      return () => {
        if (null != closure_0) {
          const _clearTimeout = clearTimeout;
          clearTimeout(closure_0);
        }
      };
    }
  }, items);
  let tmp5;
  if (null != retryAt) {
    tmp5 = first;
  }
  return tmp5;
};
