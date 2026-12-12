// Module ID: 19505
// Function ID: 19506
// Name: useConjureActivityLine
// Dependencies: [7807, 504, 7808, 19269, 19288, 2]
// Exports: default

// Module 19505 (useConjureActivityLine)
import conjureChatTurns from "conjureChatTurns" /* 7808 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 19269 */;
import ConjureStatusLabels from "ConjureStatusLabels" /* 19288 */;
import ConjureChatStore from "ConjureChatStore" /* 7807 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/home/useConjureActivityLine.tsx");

export default function useConjureActivityLine(arg0) {
  let closure_0;
  _require = arg0;
  let obj = require("get initialized");
  const items = [ConjureChatStore];
  const items1 = [arg0];
  return obj.useStateFromStores(items, () => {
    const obj = conjureChatTurns;
    const findOpenTurnResult = obj.findOpenTurn(ConjureChatStore.getMessages(closure_0));
    let tmp5 = null;
    if (null != findOpenTurnResult) {
      const tmpResult = ConjureTimelineTree;
      let currentStepLineResult = tmpResult.currentStepLine(findOpenTurnResult.steps);
      if (currentStepLineResult == null) {
        const obj3 = { activity: ConjureChatStore.getThinkingActivity(closure_0), compacting: ConjureChatStore.isCompacting(closure_0), saving: ConjureChatStore.isSaving(closure_0) };
        const thinkingLine = ConjureStatusLabels.thinkingLine;
        ConjureStatusLabels;
        currentStepLineResult = thinkingLine(obj3);
      }
      tmp5 = currentStepLineResult;
    }
    return tmp5;
  }, items1);
};
