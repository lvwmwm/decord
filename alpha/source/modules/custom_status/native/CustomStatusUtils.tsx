// Module ID: 14741
// Function ID: 14742
// Name: CustomStatusUtils
// Dependencies: [5772, 14742, 2125, 2]
// Exports: openEditCustomStatusModal

// Module 14741 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(14742, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
