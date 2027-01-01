// Module ID: 15230
// Function ID: 15231
// Name: useConjureActiveProjects
// Dependencies: [32, 19, 504, 11555, 2]
// Exports: default

// Module 15230 (useConjureActiveProjects)
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_0, dependencyMap, map, set;

let _slicedToArray = _slicedToArray_mod;
let result = size.fileFinishedImporting("modules/conjure/rail/useConjureActiveProjects.tsx");

export default function useConjureActiveProjects(arg0, open) {
  let closure_2;
  let first;
  let tmp4;
  let tmp5;
  let obj = first;
  let tmp2 = _slicedToArray;
  const obj2 = { open, left: null };
  let tmp3 = _slicedToArray(first.useState(obj2), 2);
  [tmp4, tmp5] = tmp3;
  _require = tmp5;
  let tmp6 = tmp4.open !== open ? tmp4.open : tmp4.left;
  dependencyMap = tmp6;
  if (tmp4.open !== open) {
    const obj3 = { open, left: tmp6 };
    tmp5(obj3);
  }
  const items = [tmp6];
  const effect = obj.useEffect(() => {
    if (null != closure_1) {
      tmp5((arg0) => {
        const obj = { left: null };
        const merged = Object.assign(arg0);
        return obj;
      });
    }
  }, items);
  const items1 = [arg0, open, tmp6];
  const obj4 = require("get initialized");
  const stateFromStoresArray = obj4.useStateFromStoresArray(require("conjureRailActivity").CONJURE_RAIL_ACTIVITY_STORES, () => {
    const found = closure_0.filter((id) => {
      if (id.id === closure_1_1) {
        return false;
      } else {
        const obj = closure_0(closure_1[3]);
        const conjureRailActivity = obj.readConjureRailActivity(id.id);
        let tmp4 = "working" === conjureRailActivity;
        if (!tmp4) {
          tmp4 = "unread" === conjureRailActivity && id.id !== closure_1_2;
          const tmp5 = "unread" === conjureRailActivity && id.id !== closure_1_2;
        }
        return tmp4;
      }
    });
    return found.map((id) => id.id);
  }, items1);
  let closure_3;
  const tmp2Result = tmp2(obj.useState(() => {
    set = new Set(stateFromStoresArray);
    return set;
  }), 2);
  first = tmp2Result[0];
  let tmp10 = tmp2Result[1];
  _slicedToArray = tmp10;
  if (stateFromStoresArray.some((item) => !first.has(item))) {
    let tmp12 = globalThis;
    const _Set = Set;
    const items2 = [];
    let tmp14 = first;
    let tmp15 = items2;
    HermesBuiltin.arraySpread(items2, stateFromStoresArray, HermesBuiltin.arraySpread(items2, first, 0));
    const self = this;
    const self2 = this;
    set = new Set(items2);
    if (null != open) {
      let deleteResult = set.delete(open);
    }
    tmp10(set);
  } else {
    let tmp11 = null;
  }
  const useRef = obj.useRef;
  map = new Map();
  closure_3 = useRef(map);
  const items3 = [stateFromStoresArray, first, 5000];
  const effect1 = obj.useEffect(() => {
    set = new Set(set);
    let tmp = ref.current[Symbol.iterator]();
    while (tmp !== undefined) {
      let tmp4 = closure_2(tmp2, 2);
      first = tmp4[0];
      let tmp6 = first;
      let tmp7 = tmp4[1];
      let hasItem = set.has(first);
      let hasItem1 = !hasItem;
      if (hasItem1) {
        hasItem1 = first.has(tmp6);
      }
      if (!hasItem1) {
        let _clearTimeout = clearTimeout;
        let clearTimeoutResult = clearTimeout(tmp7);
        let current = ref.current;
        let deleteResult = current.delete(tmp6);
      }
      continue;
    }
    function _loop(iter) {
      closure_0 = iter;
      if (!set.has(iter)) {
        let current = ref.current;
        const tmp = ref;
        if (!current.has(iter)) {
          const current2 = tmp.current;
          const _setTimeout = setTimeout;
          const result = current2.set(iter, setTimeout(() => {
            const current = ref.current;
            current.delete(closure_0);
            closure_2_2((items) => {
              set = new Set(items);
              set.delete(closure_1_0);
              return set;
            });
          }, 5000));
        }
      }
      return 1;
    }
    const iter = first[Symbol.iterator]();
    while (iter !== undefined) {
      let _loopResult = _loop(iter.next());
      continue;
    }
  }, items3);
  const effect2 = obj.useEffect(() => {
    const current = ref.current;
    return () => {
      const values = current.values();
      const tmp2 = values[Symbol.iterator]();
      while (tmp2 !== undefined) {
        let _clearTimeout = clearTimeout;
        let clearTimeoutResult = clearTimeout(tmp3);
        continue;
      }
      current.clear();
    };
  }, []);
  const items4 = [arg0, first];
  return obj.useMemo(() => closure_0.filter((id) => set.has(id.id)), items4);
};
export const CONJURE_RAIL_ACTIVITY_HIDE_DELAY_MS = 5000;
