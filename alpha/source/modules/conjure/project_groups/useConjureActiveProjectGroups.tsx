// Module ID: 15229
// Function ID: 15230
// Name: useConjureActiveProjectGroups
// Dependencies: [32, 19, 1234, 6263, 1392, 5552, 11554, 11551, 15230, 504, 11555, 7999, 11552, 11557, 5554, 11556, 2]
// Exports: default

// Module 15229 (useConjureActiveProjectGroups)
import conjureHomeProjectOrder from "conjureHomeProjectOrder" /* 11552 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import SortedGuildStore from "SortedGuildStore" /* 6263 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, map, map1, map2, set;

let c9 = 86400000;
let result = size.fileFinishedImporting("modules/conjure/project_groups/useConjureActiveProjectGroups.tsx");

export default function useConjureActiveProjectGroups(arg0) {
  let closure_0;
  let closure_2;
  let first;
  let stateFromStores;
  let stateFromStoresArray1;
  let stateFromStoresArray2;
  _require = arg0;
  let obj = require("useConjureHomeOwnProjects");
  const conjureProjectsByActivity = obj.useConjureProjectsByActivity(require("useConjureProjectGroups").getListedConjureProjects);
  const tmp2 = conjureProjectsByActivity(15230)(conjureProjectsByActivity, null);
  dependencyMap = tmp2;
  let obj2 = require("useConjureProjectGroups");
  const conjureProjectActivityTimes = obj2.useConjureProjectActivityTimes(conjureProjectsByActivity);
  const items = [conjureProjectsByActivity];
  const obj3 = require("get initialized");
  const stateFromStoresArray = obj3.useStateFromStoresArray(require("conjureRailActivity").CONJURE_RAIL_ACTIVITY_STORES, () => conjureProjectsByActivity.map((id) => {
    const obj = closure_1_0(closure_1_2[10]);
    return obj.readConjureProjectPriority(id.id);
  }), items);
  let obj4 = require("get initialized");
  const items1 = [first, stateFromStoresArray1];
  const items2 = [conjureProjectsByActivity];
  stateFromStoresArray1 = obj4.useStateFromStoresArray(items1, () => {
    let projectDeleting;
    let settings;
    return conjureProjectsByActivity.map((id) => {
      let isProjectDeletingResult = projectDeleting.isProjectDeleting(id.id);
      if (!isProjectDeletingResult) {
        const obj = closure_1_0(closure_1_2[11]);
        isProjectDeletingResult = obj.isConjureProjectMuted(settings.settings, id.id);
      }
      return isProjectDeletingResult;
    });
  }, items2);
  const items3 = [stateFromStoresArray2];
  const obj5 = require("get initialized");
  stateFromStoresArray2 = obj5.useStateFromStoresArray(items3, () => stateFromStoresArray2.getFlattenedGuildIds());
  const items4 = [stateFromStores];
  const obj6 = require("get initialized");
  stateFromStores = obj6.useStateFromStores(items4, () => {
    const currentUser = stateFromStores.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let tmp8 = conjureProjectActivityTimes(stateFromStoresArray.useState(Date.now), 2);
  first = tmp8[0];
  let closure_9 = tmp8[1];
  const items5 = [conjureProjectActivityTimes, first];
  const effect = stateFromStoresArray.useEffect(() => {
    let num = Infinity;
    const timestamp = Date.now();
    const iter = conjureProjectActivityTimes[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (nextResult > 0) {
        let sum = tmp4 + closure_9;
        let tmp10 = sum > first;
        if (tmp10) {
          tmp10 = tmp8 < num;
        }
        if (tmp10) {
          num = sum;
        }
      }
      continue;
    }
    if (Number.isFinite(num)) {
      const _setTimeout = setTimeout;
      const _Math = Math;
      const timeout = setTimeout(() => closure_1_9(Date.now()), Math.max(0, num - timestamp));
      return () => clearTimeout(closure_0);
    }
  }, items5);
  const items6 = [conjureProjectsByActivity, tmp2, conjureProjectActivityTimes, stateFromStoresArray, stateFromStoresArray1, stateFromStoresArray2, stateFromStores, arg0, first];
  return stateFromStoresArray.useMemo(() => {
    set = new Set(map1.map((id) => id.id));
    const set1 = new Set(set);
    map = new Map();
    map1 = new Map();
    const item = map.forEach((id, index) => {
      let num = conjureProjectActivityTimes[index];
      if (num == null) {
        num = 0;
      }
      const result = map1.set(id.id, num);
      let IDLE = stateFromStoresArray[index];
      id = id.id;
      set = map.set;
      if (IDLE == null) {
        IDLE = conjureHomeProjectOrder.ConjureProjectPriority.IDLE;
      }
      const result1 = set(id, IDLE);
      const tmp6 = true !== stateFromStoresArray1[index] && num > 0 && first - num < c9;
      if (tmp6) {
        set1.add(id.id);
      }
    });
    const obj2 = closure_0(closure_2[13]);
    let result = obj2.filterConjureProjectsByName(map, set1);
    map2 = new Map();
    const iter = result[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp6 = nextResult;
      let obj4 = closure_0(closure_2[14]);
      let result1 = obj4.conjureServerProjectGuildId(nextResult);
      let tmp10 = result1;
      if (null != result1) {
        let num = map1.get(tmp6.id);
        if (num == null) {
          num = 0;
        }
        let tmp12 = num;
        let num2 = map2.get(tmp10);
        if (num2 == null) {
          num2 = 0;
        }
        if (num > num2) {
          let result2 = map2.set(tmp10, tmp12);
        }
      }
      continue;
    }
    const found = result.filter((id) => set1.has(id.id));
    let obj = {
      active: found.sort((id, id2) => {
        let IDLE = map.get(id.id);
        const obj = map;
        if (IDLE == null) {
          IDLE = conjureHomeProjectOrder.ConjureProjectPriority.IDLE;
        }
        let IDLE2 = obj.get(id2.id);
        if (IDLE2 == null) {
          IDLE2 = conjureHomeProjectOrder.ConjureProjectPriority.IDLE;
        }
        return IDLE - IDLE2;
      }),
      hasProjects: map.length > 0
    };
    const obj7 = closure_0(closure_2[15]);
    const merged = Object.assign(obj7.groupConjureProjects(result.filter((id) => !set1.has(id.id)), stateFromStoresArray2, stateFromStores, (id) => {
      let num = map1.get(id.id);
      if (num == null) {
        num = 0;
      }
      return num;
    }, map2));
    return obj;
  }, items6);
};
export const CONJURE_ACTIVE_RECENT_WINDOW_MS = 86400000;
