// Module ID: 14990
// Function ID: 14991
// Name: matchesGroupDMRecipients
// Dependencies: [2]
// Exports: default, getGroupDMQueryTokens

// Module 14990 (matchesGroupDMRecipients)
import size from "module_2" /* 2 */;

let map, set;

let result = size.fileFinishedImporting("modules/autocompleter/matchesGroupDMRecipients.tsx");

export default function matchesGroupDMRecipients(arr, arg1) {
  let closure_0 = arg1;
  function assign(arg0, has) {
    const iter = closure_1[arg0][Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp2 = nextResult;
      if (!has.has(nextResult)) {
        let addResult = has.add(tmp2);
        let obj = map;
        let value = map.get(tmp2);
        let result = obj.set(tmp2, arg0);
        iter.return();
        let flag = true;
        return true;
      }
      continue;
    }
    return false;
  }
  if (arr.length > arg1.length) {
    let flag = false;
    return false;
  } else {
    let closure_1 = arr.map((item) => {
      closure_0 = item;
      return closure_0.flatMap((arr, index) => {
        let items1;
        if (arr.some((item) => {
          let closure_129_0;
          let closure_129_1;
          let closure_129_2;
          ({ text: closure_129_0, prefix: closure_129_1, wholeWord: closure_129_2 } = closure_1_0);
          const parts = item.split(/\s+/);
          return parts.some((item) => {
            let startsWithResult;
            const tmp = closure_1_2;
            if (tmp) {
              startsWithResult = item === length;
            } else {
              startsWithResult = item.length >= length.length && item.startsWith(closure_1_1);
            }
            return startsWithResult;
          });
        })) {
          let tmp = index;
          const items = [index];
          items1 = items;
        } else {
          items1 = [];
        }
        return items1;
      });
    });
    let tmp = globalThis;
    const _Map = Map;
    const self = this;
    const self2 = this;
    map = new Map();
    let tmp3 = map;
    return arr.every((item, index) => {
      set = new Set();
      return assign(index, set);
    });
  }
};
export function getGroupDMQueryTokens(query, flag, normalizeName) {
  if (flag === undefined) {
    flag = true;
  }
  let fn = normalizeName;
  if (normalizeName === undefined) {
    fn = function s(arg0) {
      return arg0;
    };
  }
  const parts = query.split(/[\s,]+/);
  const found = parts.filter((item) => "" !== item);
  return found.map((arr) => {
    let tmpResult;
    const tmp2 = fn(arr);
    const obj = { text: tmp2, prefix: tmpResult, wholeWord: arr.length < 3 };
    tmpResult = tmp2;
    const tmp = fn;
    if (flag) {
      tmpResult = tmp2;
      if (arr.length >= 6) {
        tmpResult = tmp(arr.slice(0, -1));
      }
    }
    return obj;
  });
}
