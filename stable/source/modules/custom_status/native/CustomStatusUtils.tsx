// Module ID: 14824
// Function ID: 14825
// Name: CustomStatusUtils
// Dependencies: [5809, 14825, 2125, 2]
// Exports: openEditCustomStatusModal

// Module 14824 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(14825, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
