// Module ID: 15054
// Function ID: 15055
// Name: CustomStatusUtils
// Dependencies: [5875, 15055, 2127, 2]
// Exports: openEditCustomStatusModal

// Module 15054 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(15055, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
