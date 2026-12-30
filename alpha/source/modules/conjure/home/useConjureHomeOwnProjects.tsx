// Module ID: 15117
// Function ID: 15118
// Name: useConjureHomeOwnProjects
// Dependencies: [7981, 5552, 504, 15115, 15116, 7982, 15118, 2]
// Exports: default, useConjureProjectsByActivity

// Module 15117 (useConjureHomeOwnProjects)
import conjureHomeProjectOrder from "conjureHomeProjectOrder" /* 15116 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/home/useConjureHomeOwnProjects.tsx");

export default function useConjureHomeOwnProjects() {
  let ownedProjects;
  const f111668 = () => ownedProjects.getOwnedProjects();
  let obj = f111668(504);
  return obj.useStateFromStoresArray(f111668(15115).CONJURE_RAIL_ACTIVITY_STORES, () => {
    let messages;
    const sortConjureProjectsByActivity = conjureHomeProjectOrder.sortConjureProjectsByActivity;
    const arr = f111668();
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
    const arr = f111668();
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
