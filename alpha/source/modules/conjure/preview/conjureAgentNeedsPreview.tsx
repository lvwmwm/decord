// Module ID: 8038
// Function ID: 8039
// Name: conjureAgentNeedsPreview
// Dependencies: [7981, 8039, 504, 2]
// Exports: conjureAgentNeedsPreview, useConjureAgentNeedsPreview

// Module 8038 (conjureAgentNeedsPreview)
import conjurePreviewControlLease from "conjurePreviewControlLease" /* 8039 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/preview/conjureAgentNeedsPreview.tsx");

export function conjureAgentNeedsPreview(projectId) {
  let isThinkingResult = ConjureChatStore.isThinking(projectId);
  if (!isThinkingResult) {
    const obj = conjurePreviewControlLease;
    isThinkingResult = obj.isConjureControlActive(projectId);
  }
  return isThinkingResult;
}
export function useConjureAgentNeedsPreview(projectId1) {
  _require = projectId1;
  const items = [ConjureChatStore];
  const items1 = [projectId1];
  const obj = require("get initialized");
  let stateFromStores = obj.useStateFromStores(items, () => ConjureChatStore.isThinking(projectId1), items1);
  const obj2 = require("conjurePreviewControlLease");
  if (!stateFromStores) {
    stateFromStores = obj2.useConjureControlActive(projectId1);
  }
  return stateFromStores;
}
