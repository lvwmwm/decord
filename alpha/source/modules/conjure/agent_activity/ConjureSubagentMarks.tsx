// Module ID: 19276
// Function ID: 19277
// Name: ConjureSubagentMarks
// Dependencies: [4345, 1113, 2]
// Exports: assignSubagentMarkKeys, isConjureSubagentMarkKey, subagentMarkName

// Module 19276 (ConjureSubagentMarks)
import intl2 from "intl" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import size from "module_2" /* 2 */;

let map;

const items = ["snail", "goat", "frog", "bunny", "cat", "caterpillar", "butterfly", "dog", "spider", "bee", "bot"];
let closure_4 = {
  snail() {
    return _modDef4345.ABeVsS;
  },
  goat() {
    return _modDef4345.dhXay8;
  },
  frog() {
    return _modDef4345.SHeweG;
  },
  bunny() {
    return _modDef4345.FytFE1;
  },
  cat() {
    return _modDef4345["5c+sHs"];
  },
  caterpillar() {
    return _modDef4345["/FYcne"];
  },
  butterfly() {
    return _modDef4345["Ib/AxK"];
  },
  dog() {
    return _modDef4345.zDjBR1;
  },
  spider() {
    return _modDef4345["6sxyrN"];
  },
  bee() {
    return _modDef4345.cVtefg;
  },
  bot() {
    return _modDef4345.MjCw0v;
  }
};
let result = size.fileFinishedImporting("modules/conjure/agent_activity/ConjureSubagentMarks.tsx");

export const CONJURE_SUBAGENT_MARK_KEYS = items;
export function isConjureSubagentMarkKey(helperMark) {
  return items.includes(helperMark);
}
export function subagentMarkName(helperMark) {
  const intl = intl2.intl;
  return intl.string(closure_4[helperMark]());
}
export function assignSubagentMarkKeys(arr) {
  let length;
  let closure_0 = items;
  let c1 = 0;
  let str = arr[0];
  arr = items;
  if (str == null) {
    str = "";
  }
  let num = 0;
  let num2 = 0;
  if (0 < str.length) {
    do {
      let result = (31 * num2 + str.charCodeAt(num)) % arr.length;
      c1 = result;
      num = num + 1;
      num2 = result;
      length = str.length;
    } while (num < length);
  }
  map = new Map();
  const item = arr.forEach((item, index) => {
    const result = map.set(item, length[(c1 + index) % length.length]);
  });
  return map;
}
