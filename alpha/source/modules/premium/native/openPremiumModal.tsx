// Module ID: 10332
// Function ID: 10333
// Name: openPremiumModal
// Dependencies: [5875, 10333, 2127, 2]
// Exports: default

// Module 10332 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10333, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
