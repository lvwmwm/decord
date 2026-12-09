// Module ID: 14709
// Function ID: 14710
// Name: CustomStatusUtils
// Dependencies: [5757, 14710, 2124, 2]
// Exports: openEditCustomStatusModal

// Module 14709 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(14710, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
