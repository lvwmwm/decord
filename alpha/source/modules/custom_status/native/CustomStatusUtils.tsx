// Module ID: 15218
// Function ID: 15219
// Name: CustomStatusUtils
// Dependencies: [5973, 15219, 2128, 2]
// Exports: openEditCustomStatusModal

// Module 15218 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(15219, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
