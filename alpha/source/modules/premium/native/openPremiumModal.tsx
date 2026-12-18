// Module ID: 10359
// Function ID: 10360
// Name: openPremiumModal
// Dependencies: [5903, 10360, 2127, 2]
// Exports: default

// Module 10359 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10360, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
