// Module ID: 14785
// Function ID: 14786
// Name: CustomStatusUtils
// Dependencies: [5806, 14786, 2125, 2]
// Exports: openEditCustomStatusModal

// Module 14785 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(14786, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
