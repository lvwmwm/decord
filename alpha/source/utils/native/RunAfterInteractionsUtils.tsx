// Module ID: 7368
// Function ID: 7369
// Name: RunAfterInteractionsUtils
// Dependencies: [5047, 2]
// Exports: runAfterInteractions

// Module 7368 (RunAfterInteractionsUtils)
import Timers from "Timers" /* 5047 */;
import size from "module_2" /* 2 */;

function runAfterInteractions(arg0, MINUTE) {
  let closure_0 = arg0;
  let num = MINUTE;
  if (MINUTE === undefined) {
    num = 2000;
  }
  const immediate = setImmediate(() => {
    delayedCall.cancel();
    try {
      closure_0();
    } catch (tmp4) {
      closure_0 = tmp4;
      const _setTimeout = setTimeout;
      const timerId = setTimeout(() => {
        throw closure_0;
      }, 0);
    }
  });
  const delayedCall = new Timers.DelayedCall(num, () => {
    clearImmediate(closure_1);
    closure_0();
  });
  delayedCall.delay();
  return {
    cancel() {
      delayedCall.cancel();
      clearImmediate(closure_1);
    }
  };
}
const result = size.fileFinishedImporting("utils/native/RunAfterInteractionsUtils.tsx");

export default { runAfterInteractions };
export { runAfterInteractions };
