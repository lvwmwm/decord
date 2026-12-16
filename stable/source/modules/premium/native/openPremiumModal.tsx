// Module ID: 10179
// Function ID: 10180
// Name: openPremiumModal
// Dependencies: [5757, 10180, 2124, 2]
// Exports: default

// Module 10179 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10180, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
