// Module ID: 9311
// Function ID: 9312
// Name: AppChannelInlineChatStore
// Dependencies: [19, 2]
// Exports: closeAppChannelInlineChat, isAppChannelInlineChatOpen, openAppChannelInlineChat, useAppChannelInlineChatOwner, useIsAppChannelInlineChatOpen

// Module 9311 (AppChannelInlineChatStore)
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

function notify() {
  for (const item10005 of set1) {
    let item10005Result = item10005();
    continue;
  }
}
function subscribe(arg0) {
  let closure_0 = arg0;
  set1.add(arg0);
  return () => {
    set1.delete(closure_0);
  };
}
let react = react_mod;
let set = new Set();
const map = new Map();
const set1 = new Set();
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannelInlineChatStore.tsx");

export function isAppChannelInlineChatOpen(arg0) {
  return set.has(arg0);
}
export function openAppChannelInlineChat(arg0) {
  const obj = set;
  if (!set.has(arg0)) {
    obj.add(arg0);
    notify();
  }
}
export function closeAppChannelInlineChat(arg0) {
  if (set.delete(arg0)) {
    notify();
  }
}
export function useIsAppChannelInlineChatOpen(arg0) {
  let closure_0;
  react = arg0;
  return react.useSyncExternalStore(subscribe, () => set.has(closure_0), () => false);
}
export function useAppChannelInlineChatOwner(arg0, arg1, set) {
  react = arg0;
  let closure_1 = arg1;
  let current = set;
  let closure_3 = react.useRef(set);
  const items = [set];
  const layoutEffect = react.useLayoutEffect(() => {
    closure_3.current = current;
  }, items);
  const items1 = [arg0, arg1];
  const effect = react.useEffect(function() {
    if (set) {
      let tmp = globalThis;
      const _Symbol = Symbol;
      const SymbolResult = Symbol("AppChannelInlineChatOwner");
      closure_0 = SymbolResult;
      let obj = current;
      let value = current.get(closure_0);
      let tmp4 = null;
      const tmp3 = closure_0;
      if (null == value) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set();
        const result = obj.set(tmp3, set);
        value = set;
      }
      value.add(SymbolResult);
      return () => {
        let ref;
        const tmp = closure_0;
        let value = map.get(closure_0);
        const obj = map;
        if (value != null) {
          value.delete(closure_0);
        }
        let tmp4 = null != value;
        if (tmp4) {
          let num = 0;
          tmp4 = 0 === value.size;
        }
        if (tmp4) {
          obj.delete(tmp);
        }
        queueMicrotask(() => {
          const value = closure_2_2.get(closure_1_0);
          let num;
          if (value != null) {
            num = value.size;
          }
          if (num == null) {
            num = 0;
          }
          const hasItem = 0 === num && set.has(tmp);
          if (hasItem) {
            current = ref.current;
            if (current != null) {
              current();
            }
            if (set.delete(closure_1_0)) {
              closure_2_4();
            }
          }
        });
      };
    }
  }, items1);
}
