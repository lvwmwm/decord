// Module ID: 10096
// Function ID: 10097
// Name: openPremiumModal
// Dependencies: [5783, 10097, 2124, 2]
// Exports: default

// Module 10096 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10097, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
