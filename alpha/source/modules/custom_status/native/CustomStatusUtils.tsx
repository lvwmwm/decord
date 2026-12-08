// Module ID: 14716
// Function ID: 14717
// Name: CustomStatusUtils
// Dependencies: [5758, 14717, 2124, 2]
// Exports: openEditCustomStatusModal

// Module 14716 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(14717, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
