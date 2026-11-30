// Module ID: 9530
// Function ID: 9531
// Name: CustomStatusUtils
// Dependencies: [6131, 9531, 2121, 2]
// Exports: openEditCustomStatusModal

// Module 9530 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6131 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(9531, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
