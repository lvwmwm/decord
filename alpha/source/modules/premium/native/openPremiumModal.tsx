// Module ID: 10201
// Function ID: 10202
// Name: openPremiumModal
// Dependencies: [5772, 10202, 2125, 2]
// Exports: default

// Module 10201 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10202, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
