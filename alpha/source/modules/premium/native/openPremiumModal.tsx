// Module ID: 10174
// Function ID: 10175
// Name: openPremiumModal
// Dependencies: [5754, 10175, 2124, 2]
// Exports: default

// Module 10174 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10175, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
