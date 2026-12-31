// Module ID: 11543
// Function ID: 11544
// Name: useConjureHomeOwnProjects
// Dependencies: [7981, 5552, 504, 11544, 11541, 7982, 11542, 2]
// Exports: default, useConjureProjectsByActivity

// Module 11543 (useConjureHomeOwnProjects)
import conjureHomeProjectOrder from "conjureHomeProjectOrder" /* 11541 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/home/useConjureHomeOwnProjects.tsx");

export default function useConjureHomeOwnProjects() {
  let ownedProjects;
  const f103962 = () => ownedProjects.getOwnedProjects();
  let obj = f103962(504);
  return obj.useStateFromStoresArray(f103962(11544).CONJURE_RAIL_ACTIVITY_STORES, () => {
    let messages;
    const sortConjureProjectsByActivity = conjureHomeProjectOrder.sortConjureProjectsByActivity;
    const arr = f103962();
    return sortConjureProjectsByActivity(arr.map((id) => {
      let conjureTurnStartedAtResult;
      let obj2;
      let tmpResult2;
      const obj = closure_1_0(closure_1_1[5]);
      const findOpenTurnResult = obj.findOpenTurn(messages.getMessages(id.id));
      const obj3 = { project: id, turnStartedAt: conjureTurnStartedAtResult, finishedAt: obj2.getFinishedAt(id.id), priority: tmpResult2.readConjureProjectPriority(id.id) };
      conjureTurnStartedAtResult = null;
      obj2 = messages;
      if (null != findOpenTurnResult) {
        const tmpResult = closure_1_0(closure_1_1[6]);
        conjureTurnStartedAtResult = tmpResult.conjureTurnStartedAt(findOpenTurnResult);
      }
      tmpResult2 = closure_1_0(closure_1_1[3]);
      return obj3;
    }));
  }, []);
};
export function useConjureProjectsByActivity(getListedConjureProjects, items) {
  _require = getListedConjureProjects;
  if (items === undefined) {
    items = [];
  }
  const obj = require("get initialized");
  return obj.useStateFromStoresArray(require("conjureRailActivity").CONJURE_RAIL_ACTIVITY_STORES, () => {
    let messages;
    const sortConjureProjectsByActivity = conjureHomeProjectOrder.sortConjureProjectsByActivity;
    const arr = f103962();
    return sortConjureProjectsByActivity(arr.map((id) => {
      let conjureTurnStartedAtResult;
      let obj2;
      let tmpResult2;
      const obj = closure_1_0(closure_1_1[5]);
      const findOpenTurnResult = obj.findOpenTurn(messages.getMessages(id.id));
      const obj3 = { project: id, turnStartedAt: conjureTurnStartedAtResult, finishedAt: obj2.getFinishedAt(id.id), priority: tmpResult2.readConjureProjectPriority(id.id) };
      conjureTurnStartedAtResult = null;
      obj2 = messages;
      if (null != findOpenTurnResult) {
        const tmpResult = closure_1_0(closure_1_1[6]);
        conjureTurnStartedAtResult = tmpResult.conjureTurnStartedAt(findOpenTurnResult);
      }
      tmpResult2 = closure_1_0(closure_1_1[3]);
      return obj3;
    }));
  }, items);
}
