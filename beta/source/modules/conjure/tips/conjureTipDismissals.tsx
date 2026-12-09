// Module ID: 19113
// Function ID: 19114
// Name: conjureTipDismissals
// Dependencies: [19, 510, 2]
// Exports: dismissConjureTip, useConjureTipDismissalsVersion

// Module 19113 (conjureTipDismissals)
import Storage4 from "Storage" /* 510 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let set2;

function isConjureTipDismissed(dismissal, arg1) {
  dismissal = dismissal.dismissal;
  if (undefined === dismissal) {
    return false;
  } else if ("session" === dismissal) {
    const _HermesInternal = HermesInternal;
    return set.has("" + arg1 + ":" + dismissal.id);
  } else if ("app" === dismissal) {
    const Storage2 = Storage4.Storage;
    const value = Storage2.get(conjureTipDismissals);
    let forever;
    if (value != null) {
      forever = value.forever;
    }
    let app;
    if (value != null) {
      app = value.app;
    }
    if (app == null) {
      app = {};
    }
    let hasItem;
    if (app[arg1] != null) {
      hasItem = obj2.includes(dismissal.id);
    }
    return true === hasItem;
  } else if ("forever" === dismissal) {
    const Storage = Storage4.Storage;
    const value2 = Storage.get(conjureTipDismissals);
    let forever1;
    if (value2 != null) {
      forever1 = value2.forever;
    }
    if (forever1 == null) {
      forever1 = [];
    }
    let app1;
    if (value2 != null) {
      app1 = value2.app;
    }
    return forever1.includes(dismissal.id);
  }
}
function subscribe(arg0) {
  let closure_0 = arg0;
  set1.add(arg0);
  return () => set1.delete(closure_0);
}
const conjureTipDismissals = "conjureTipDismissals";
const set = new Set();
const set1 = new Set();
let closure_6 = 0;
let result = size.fileFinishedImporting("modules/conjure/tips/conjureTipDismissals.tsx");

export { isConjureTipDismissed };
export function dismissConjureTip(tip, arg1) {
  let app;
  let items2;
  let obj3;
  if (null != tip.dismissal) {
    if (!isConjureTipDismissed(tip, arg1)) {
      const Storage = Storage4.Storage;
      const value = Storage.get(conjureTipDismissals);
      let forever;
      if (value != null) {
        forever = value.forever;
      }
      if (forever == null) {
        forever = [];
      }
      const obj = { forever, app };
      app = undefined;
      if (value != null) {
        app = value.app;
      }
      if (app == null) {
        app = {};
      }
      const dismissal = tip.dismissal;
      if ("session" === dismissal) {
        const _HermesInternal = HermesInternal;
        set.add("" + arg1 + ":" + tip.id);
      } else if ("app" === dismissal) {
        const Storage2 = tmp2(510).Storage;
        const obj2 = { app: obj3 };
        const merged = Object.assign(obj);
        obj3 = {};
        const merged1 = Object.assign(obj.app);
        let items = obj.app[arg1];
        if (items == null) {
          items = [];
        }
        const items1 = [];
        items1[HermesBuiltin.arraySpread(items1, items, 0)] = tip.id;
        obj3[arg1] = items1;
        const result = set(tmp4, obj2);
      } else if ("forever" === dismissal) {
        const Storage3 = tmp2(510).Storage;
        const obj4 = { forever: items2 };
        set2 = Storage3.set;
        const merged2 = Object.assign(obj);
        items2 = [];
        items2[HermesBuiltin.arraySpread(items2, obj.forever, 0)] = tip.id;
        set2(conjureTipDismissals, obj4);
      }
      closure_6 = closure_6 + 1;
      const item = set1.forEach((fn) => fn());
    }
  }
}
export function useConjureTipDismissalsVersion() {
  return react.useSyncExternalStore(subscribe, () => closure_1_6);
}
