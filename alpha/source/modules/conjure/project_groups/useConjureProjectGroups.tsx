// Module ID: 15125
// Function ID: 15126
// Name: useConjureProjectGroups
// Dependencies: [19, 6263, 1392, 7981, 5552, 504, 7982, 15116, 15118, 15117, 15126, 15127, 2]
// Exports: default, useConjureProjectActivityTimes

// Module 15125 (useConjureProjectGroups)
import react from "react" /* 19 */;
import SortedGuildStore from "SortedGuildStore" /* 6263 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, map, set;

function getListedConjureProjects() {
  return ConjureProjectStore.getRailProjects();
}
let result = size.fileFinishedImporting("modules/conjure/project_groups/useConjureProjectGroups.tsx");

export default function useConjureProjectGroups(arg0) {
  let closure_0;
  let conjureProjectsByActivity;
  let stateFromStores;
  let stateFromStoresArray1;
  _require = arg0;
  let obj = require("useConjureHomeOwnProjects");
  conjureProjectsByActivity = obj.useConjureProjectsByActivity(getListedConjureProjects);
  let obj2 = require("get initialized");
  const items = [ConjureChatStore];
  const items1 = [conjureProjectsByActivity];
  const stateFromStoresArray = obj2.useStateFromStoresArray(items, () => {
    let messages;
    return conjureProjectsByActivity.map((id) => {
      let conjureTurnStartedAtResult;
      let obj2;
      const obj = conjureProjectsByActivity(closure_1_1[6]);
      const findOpenTurnResult = obj.findOpenTurn(messages.getMessages(id.id));
      const obj3 = { project: id, turnStartedAt: conjureTurnStartedAtResult, finishedAt: obj2.getFinishedAt(id.id) };
      conjureTurnStartedAtResult = null;
      const conjureProjectActivityAt = conjureProjectsByActivity(closure_1_1[7]).conjureProjectActivityAt;
      conjureProjectsByActivity(closure_1_1[7]);
      obj2 = messages;
      const tmp = conjureProjectsByActivity;
      const tmp2 = closure_1_1;
      if (null != findOpenTurnResult) {
        const tmpResult = tmp(tmp2[8]);
        conjureTurnStartedAtResult = tmpResult.conjureTurnStartedAt(findOpenTurnResult);
      }
      return conjureProjectActivityAt(obj3);
    });
  }, items1);
  let obj3 = require("get initialized");
  const items2 = [stateFromStoresArray1];
  stateFromStoresArray1 = obj3.useStateFromStoresArray(items2, () => stateFromStoresArray1.getFlattenedGuildIds());
  const items3 = [stateFromStores];
  const obj4 = require("get initialized");
  stateFromStores = obj4.useStateFromStores(items3, () => {
    const currentUser = stateFromStores.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items4 = [conjureProjectsByActivity, stateFromStoresArray, stateFromStoresArray1, stateFromStores, arg0];
  return stateFromStoresArray.useMemo(() => {
    map = new Map();
    const item = conjureProjectsByActivity.forEach((id, index) => {
      let num = stateFromStoresArray[index];
      id = id.id;
      set = map.set;
      if (num == null) {
        num = 0;
      }
      const result = set(id, num);
    });
    const obj = { hasProjects: conjureProjectsByActivity.length > 0 };
    const groupConjureProjects = closure_0(conjureProjectsByActivity[10]).groupConjureProjects;
    closure_0(conjureProjectsByActivity[10]);
    const obj2 = closure_0(conjureProjectsByActivity[11]);
    const merged = Object.assign(groupConjureProjects(obj2.filterConjureProjectsByName(conjureProjectsByActivity, map), stateFromStoresArray1, stateFromStores, (id) => {
      let num = map.get(id.id);
      if (num == null) {
        num = 0;
      }
      return num;
    }));
    return obj;
  }, items4);
};
export { getListedConjureProjects };
export function useConjureProjectActivityTimes(conjureProjectsByActivity) {
  _require = conjureProjectsByActivity;
  const items = [ConjureChatStore];
  const items1 = [conjureProjectsByActivity];
  const obj = require("get initialized");
  return obj.useStateFromStoresArray(items, () => {
    let messages;
    return conjureProjectsByActivity.map((id) => {
      let conjureTurnStartedAtResult;
      let obj2;
      const obj = conjureProjectsByActivity(closure_1_1[6]);
      const findOpenTurnResult = obj.findOpenTurn(messages.getMessages(id.id));
      const obj3 = { project: id, turnStartedAt: conjureTurnStartedAtResult, finishedAt: obj2.getFinishedAt(id.id) };
      conjureTurnStartedAtResult = null;
      const conjureProjectActivityAt = conjureProjectsByActivity(closure_1_1[7]).conjureProjectActivityAt;
      conjureProjectsByActivity(closure_1_1[7]);
      obj2 = messages;
      const tmp = conjureProjectsByActivity;
      const tmp2 = closure_1_1;
      if (null != findOpenTurnResult) {
        const tmpResult = tmp(tmp2[8]);
        conjureTurnStartedAtResult = tmpResult.conjureTurnStartedAt(findOpenTurnResult);
      }
      return conjureProjectActivityAt(obj3);
    });
  }, items1);
}
