// Module ID: 14529
// Function ID: 14530
// Name: CustomStatusUtils
// Dependencies: [5719, 14530, 2123, 2]
// Exports: openEditCustomStatusModal

// Module 14529 (CustomStatusUtils)
import asyncRequire from "asyncRequire" /* 2123 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/native/CustomStatusUtils.tsx");

export function openEditCustomStatusModal(arg0) {
  let _prompt;
  let analyticsLocations;
  ({ analyticsLocations, prompt: _prompt } = arg0);
  const obj = ModalActionCreatorsDefault;
  const obj2 = { analyticsLocations, prompt: _prompt };
  obj.pushLazy(asyncRequire(14530, dependencyMap.paths), obj2, undefined, { presentation: "modal" });
}
