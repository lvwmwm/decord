// Module ID: 14707
// Function ID: 14708
// Name: CustomStatusUtils
// Dependencies: [5755, 14708, 2124, 2]
// Exports: openEditCustomStatusModal

// Module 14707 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(14708, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
