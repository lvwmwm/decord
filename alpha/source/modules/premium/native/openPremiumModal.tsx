// Module ID: 10329
// Function ID: 10330
// Name: openPremiumModal
// Dependencies: [5878, 10330, 2126, 2]
// Exports: default

// Module 10329 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10330, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
