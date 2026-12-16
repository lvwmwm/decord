// Module ID: 14910
// Function ID: 14911
// Name: CustomStatusUtils
// Dependencies: [5878, 14911, 2126, 2]
// Exports: openEditCustomStatusModal

// Module 14910 (CustomStatusUtils)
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
  obj.pushLazy(asyncRequire(14911, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
