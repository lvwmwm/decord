// Module ID: 19056
// Function ID: 19057
// Name: useConjureServerRailState
// Dependencies: [19, 6266, 5552, 11544, 504, 1456, 5554, 5791, 7997, 11516, 2]
// Exports: default, useConjureServerOtherActiveUsers, useConjureServerProjectIds

// Module 19056 (useConjureServerRailState)
import conjureRailActivity2 from "conjureRailActivity" /* 11544 */;
import react from "react" /* 19 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6266 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, project;

let items = [];
items[HermesBuiltin.arraySpread(items, conjureRailActivity2.CONJURE_RAIL_ACTIVITY_STORES, 0)] = UserGuildSettingsStore;
let result = size.fileFinishedImporting("modules/conjure/server_workspace/useConjureServerRailState.tsx");

export default function useConjureServerRailState(arg0) {
  let closure_0;
  _require = arg0;
  let obj = require("get initialized");
  items = [arg0];
  return obj.useStateFromStoresObject(items, () => {
    let muted;
    function readConjureServerRailState(arg0) {
      let unreadCount = 0;
      let working = false;
      const iter = arg0[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let obj = project;
        let tmp2 = nextResult;
        project = project.getProject(nextResult);
        let tmp4 = closure_1_0;
        let tmp5 = closure_1_1;
        let obj2 = closure_1_0(closure_1_1[3]);
        let conjureRailActivity = obj2.readConjureRailActivity(nextResult);
        let tmp7 = working;
        if (!tmp7) {
          let isRailProjectResult = "working" === conjureRailActivity;
          if (isRailProjectResult) {
            isRailProjectResult = null != project;
          }
          if (isRailProjectResult) {
            isRailProjectResult = obj.isRailProject(project);
          }
          working = isRailProjectResult;
        }
        let tmp4Result = tmp4(tmp5[6]);
        let result = tmp4Result.conjureServerProjectGuildId(project);
        let isMutedResult = null == result;
        if (!isMutedResult) {
          isMutedResult = muted.isMuted(tmp14);
        }
        if (!isMutedResult) {
          if ("unread" === conjureRailActivity) {
            let _Math = Math;
            let tmp4Result2 = tmp4(tmp5[8]);
            unreadCount = unreadCount + max(1, tmp4Result2.getConjureProjectMentionCount(tmp2));
          }
        }
        continue;
      }
      return { unreadCount, working };
    }
    return readConjureServerRailState(closure_0);
  }, items);
};
export function useConjureServerProjectIds(arg0) {
  let closure_0;
  _require = arg0;
  items = [ConjureProjectStore, ];
  const useStateFromStoresArray = require("get initialized").useStateFromStoresArray;
  require("get initialized");
  items[1] = require("ApexExperiment").ApexExperimentStore;
  const items1 = [arg0];
  return useStateFromStoresArray(items, () => memo.flatMap((item) => {
    const obj = memo(closure_1_1[6]);
    const conjureServerProjects = obj.getConjureServerProjects(item);
    const tmp = memo;
    const tmp2 = closure_1_1;
    if (0 !== conjureServerProjects.length) {
      const tmpResult = tmp(tmp2[7]);
      if (tmpResult.isConjureGuildEnabledWithoutExposure(item, "ConjureServerRailState")) {
        const mapped = conjureServerProjects.map((id) => id.id);
      }
      return [];
    }
  }), items1);
}
export function useConjureServerOtherActiveUsers(id) {
  let closure_0 = id;
  items = [id];
  const memo = react.useMemo(() => {
    items = [closure_0];
    return items;
  }, items);
  let tmp2 = memo(504);
  const items1 = [ConjureProjectStore, ];
  const useStateFromStoresArray = tmp2.useStateFromStoresArray;
  items1[1] = memo(1456).ApexExperimentStore;
  const items2 = [memo];
  const stateFromStoresArray = useStateFromStoresArray(items1, () => memo.flatMap((item) => {
    const obj = memo(closure_1_1[6]);
    const conjureServerProjects = obj.getConjureServerProjects(item);
    const tmp = memo;
    const tmp2 = closure_1_1;
    if (0 !== conjureServerProjects.length) {
      const tmpResult = tmp(tmp2[7]);
      if (tmpResult.isConjureGuildEnabledWithoutExposure(item, "ConjureServerRailState")) {
        const mapped = conjureServerProjects.map((id) => id.id);
      }
      return [];
    }
  }), items2);
  let obj = memo(11516);
  return obj.useConjureOtherActiveUsersForProjects(stateFromStoresArray, id, { subscribePresence: true });
}
