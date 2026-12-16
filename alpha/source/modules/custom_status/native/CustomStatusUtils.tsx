// Module ID: 14912
// Function ID: 14913
// Name: CustomStatusUtils
// Dependencies: [5878, 14913, 2126, 2]
// Exports: openEditCustomStatusModal

// Module 14912 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(14913, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
