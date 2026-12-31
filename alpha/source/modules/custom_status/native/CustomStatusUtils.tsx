// Module ID: 15392
// Function ID: 15393
// Name: CustomStatusUtils
// Dependencies: [5974, 15393, 2128, 2]
// Exports: openEditCustomStatusModal

// Module 15392 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(15393, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
