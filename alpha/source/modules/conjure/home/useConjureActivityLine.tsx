// Module ID: 19611
// Function ID: 19612
// Name: useConjureActivityLine
// Dependencies: [7978, 504, 19612, 7979, 7982, 19613, 2]
// Exports: default

// Module 19611 (useConjureActivityLine)
import conjureChatTurns from "conjureChatTurns" /* 7979 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 7982 */;
import ConjureStatusLabels from "ConjureStatusLabels" /* 19613 */;
import ConjureChatStore from "ConjureChatStore" /* 7978 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const result = size.fileFinishedImporting("modules/conjure/home/useConjureActivityLine.tsx");

export default function useConjureActivityLine(arg0) {
  let closure_0;
  let closure_2;
  _require = arg0;
  let obj = require("get initialized");
  const items = [ConjureChatStore];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureChatStore.getModelRetry(closure_0), items1);
  const tmp2 = stateFromStores(19612)(stateFromStores);
  dependencyMap = tmp2;
  const items2 = [ConjureChatStore];
  const items3 = [arg0, stateFromStores, tmp2];
  const obj2 = require("get initialized");
  return obj2.useStateFromStores(items2, () => {
    const obj = conjureChatTurns;
    const findOpenTurnResult = obj.findOpenTurn(ConjureChatStore.getMessages(closure_0));
    let tmp5 = null;
    if (null != findOpenTurnResult) {
      const tmpResult = ConjureTimelineTree;
      let currentStepLineResult = tmpResult.currentStepLine(findOpenTurnResult.steps);
      if (currentStepLineResult == null) {
        const obj3 = { activity: ConjureChatStore.getThinkingActivity(closure_0), compacting: ConjureChatStore.isCompacting(closure_0), retry: stateFromStores, saving: ConjureChatStore.isSaving(closure_0) };
        const thinkingLine = ConjureStatusLabels.thinkingLine;
        ConjureStatusLabels;
        currentStepLineResult = thinkingLine(obj3, closure_2);
      }
      tmp5 = currentStepLineResult;
    }
    return tmp5;
  }, items3);
};
