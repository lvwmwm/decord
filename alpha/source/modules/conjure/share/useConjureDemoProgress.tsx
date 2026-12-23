// Module ID: 12836
// Function ID: 12837
// Name: useConjureDemoProgress
// Dependencies: [32, 19, 1114, 4499, 2]
// Exports: default

// Module 12836 (useConjureDemoProgress)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/useConjureDemoProgress.tsx");

export default function useConjureDemoProgress(active) {
  let first;
  let intl;
  let tmp3;
  let tmp5;
  let tmp6;
  let closure_0 = active;
  let num = arg1;
  if (arg1 === undefined) {
    num = 0;
  }
  const obj2 = { active, resetKey: num };
  [first, tmp3] = react.useState(obj2);
  [tmp5, tmp6] = react.useState(0);
  let c1 = tmp6;
  _slicedToArray(react.useState(0), 2);
  const obj = react;
  const tmp7 = first.active === active && first.resetKey === num;
  if (!tmp7) {
    const obj3 = { active, resetKey: num };
    tmp3(obj3);
    tmp6(0);
  }
  const items = [active, num];
  const effect = obj.useEffect(() => {
    let closure_1;
    const tmp = closure_0;
    if (tmp) {
      const _Date = Date;
      closure_0 = Date.now();
      const _setInterval = setInterval;
      const interval = setInterval(() => {
        c1(Math.max(0, Date.now() - closure_0));
      }, 250);
      return () => clearInterval(closure_1);
    }
  }, items);
  const obj4 = { progress: Math.round(8 + 86 * (1 - Math.exp(-tmp5 / 18000))), label: intl.string(_modDef4499.n5k0XM), showSlowHint: tmp5 >= 6000 };
  intl = intl2.intl;
  return obj4;
};
