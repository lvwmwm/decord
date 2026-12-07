// Module ID: 10177
// Function ID: 10178
// Name: openPremiumModal
// Dependencies: [5755, 10178, 2124, 2]
// Exports: default

// Module 10177 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10178, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
