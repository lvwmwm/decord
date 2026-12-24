// Module ID: 10451
// Function ID: 10452
// Name: openPremiumModal
// Dependencies: [5973, 10452, 2128, 2]
// Exports: default

// Module 10451 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10452, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
