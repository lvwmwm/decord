// Module ID: 14982
// Function ID: 14983
// Name: CustomStatusUtils
// Dependencies: [5903, 14983, 2127, 2]
// Exports: openEditCustomStatusModal

// Module 14982 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(14983, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
