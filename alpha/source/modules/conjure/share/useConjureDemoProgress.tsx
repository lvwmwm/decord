// Module ID: 13062
// Function ID: 13063
// Name: useConjureDemoProgress
// Dependencies: [32, 19, 5399, 504, 1114, 4499, 2]
// Exports: default

// Module 13062 (useConjureDemoProgress)
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let _slicedToArray = _slicedToArray_mod;
const result = size.fileFinishedImporting("modules/conjure/share/useConjureDemoProgress.tsx");

export default function useConjureDemoProgress(pending) {
  let c3;
  let completedFromProgress;
  let intl;
  let num2;
  let tmp5;
  let tmp6;
  let tmp7;
  let useReducedMotion;
  const f107812 = () => ({ resetKey: num, pending, ready: flag, hadPending: pending, elapsedMs: 0, completedFromProgress: 12, completionDone: false });
  _require = pending;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let num = arg2;
  if (arg2 === undefined) {
    num = 0;
  }
  _slicedToArray = undefined;
  let str;
  let tmp = _require;
  let obj = require("get initialized");
  const items = [AccessibilityStore];
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  [tmp5, tmp6] = str.useState(f107812);
  _slicedToArray(str.useState(f107812), 2);
  _slicedToArray = tmp6;
  if (tmp5.resetKey !== num) {
    const obj3 = { resetKey: num, pending, ready: flag, hadPending: pending, elapsedMs: 0, completedFromProgress: 12, completionDone: false };
    tmp6(obj3);
    tmp7 = obj3;
  } else if (tmp5.pending !== pending) {
    const obj4 = { resetKey: num, pending, ready: flag, hadPending: tmp5.hadPending || pending, elapsedMs: num2, completedFromProgress, completionDone: !(pending && !tmp5.pending) && tmp5.completionDone };
    num2 = 0;
    const tmp9 = flag && !tmp5.ready;
    if (!(pending && !tmp5.pending)) {
      num2 = tmp5.elapsedMs;
    }
    if (tmp9) {
      const elapsedMs = tmp5.elapsedMs;
      const _Math = Math;
      const _Math2 = Math;
      const diff = 1 - Math.exp(-elapsedMs / 1800);
      const _Math3 = Math;
      const _Math4 = Math;
      completedFromProgress = Math.min(94, Math.round(12 + 46 * diff + 36 * (1 - Math.exp(-elapsedMs / 22000))));
    } else {
      completedFromProgress = tmp5.completedFromProgress;
    }
    tmp6(obj4);
    tmp7 = obj4;
  } else {
    tmp7 = tmp5;
  }
  str = "loading";
  if (!pending) {
    let str2 = "idle";
    if (flag) {
      if (tmp7.hadPending) {
        let str3;
        if (!stateFromStores) {
          str3 = "completing";
        }
        str2 = str3;
      }
      str3 = "done";
    }
    str = str2;
  }
  const items1 = [str, num];
  const effect = obj2.useEffect(() => {
    let closure_1;
    if ("loading" === str) {
      let tmp = globalThis;
      const _Date = Date;
      let closure_0 = Date.now();
      const _setInterval = setInterval;
      const interval = setInterval(() => {
        closure_0 = Math.max(0, Date.now() - closure_0);
        let tmp = c3((resetKey) => {
          let tmp = resetKey;
          if (resetKey.resetKey === closure_2_2) {
            tmp = resetKey;
            if (resetKey.pending) {
              const obj = { elapsedMs };
              const merged = Object.assign(resetKey);
              tmp = obj;
            }
          }
          return tmp;
        });
      }, 100);
      return () => clearInterval(closure_1);
    }
  }, items1);
  const items2 = [str, num];
  const effect1 = obj2.useEffect(() => {
    let closure_0;
    if ("completing" === str) {
      let tmp = globalThis;
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => {
        let tmp = closure_1_3((resetKey) => {
          let tmp = resetKey;
          if (resetKey.resetKey === closure_1_2) {
            const obj = { completionDone: true };
            const merged = Object.assign(resetKey);
            tmp = obj;
          }
          return tmp;
        });
      }, 440);
      return () => clearTimeout(closure_0);
    }
  }, items2);
  let num10 = 100;
  if ("completing" !== str) {
    num10 = 100;
    if ("done" !== str) {
      const elapsedMs2 = tmp7.elapsedMs;
      const _Math5 = Math;
      const _Math6 = Math;
      const diff1 = 1 - Math.exp(-elapsedMs2 / 1800);
      const _Math7 = Math;
      const _Math8 = Math;
      num10 = Math.min(94, Math.round(12 + 46 * diff1 + 36 * (1 - Math.exp(-elapsedMs2 / 22000))));
    }
  }
  const obj5 = { phase: str, progress: num10, completedFromProgress: tmp7.completedFromProgress, label: intl.string(flag(num[5]).n5k0XM), showSlowHint: tmp17 };
  intl = tmp(tmp2[4]).intl;
  return obj5;
};
export const DEMO_COMPLETE_FILL_MS = 200;
export const DEMO_REVEAL_FADE_MS = 240;
export const DEMO_COMPLETE_TOTAL_MS = 440;
