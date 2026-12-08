// Module ID: 10187
// Function ID: 10188
// Name: openPremiumModal
// Dependencies: [5758, 10188, 2124, 2]
// Exports: default

// Module 10187 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10188, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
