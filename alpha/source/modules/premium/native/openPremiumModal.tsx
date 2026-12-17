// Module ID: 10341
// Function ID: 10342
// Name: openPremiumModal
// Dependencies: [5894, 10342, 2127, 2]
// Exports: default

// Module 10341 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10342, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
