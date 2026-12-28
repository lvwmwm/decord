// Module ID: 10452
// Function ID: 10453
// Name: openPremiumModal
// Dependencies: [5973, 10453, 2128, 2]
// Exports: default

// Module 10452 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10453, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
