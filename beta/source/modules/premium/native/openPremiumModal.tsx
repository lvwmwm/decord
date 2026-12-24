// Module ID: 10446
// Function ID: 10447
// Name: openPremiumModal
// Dependencies: [5971, 10447, 2128, 2]
// Exports: default

// Module 10446 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10447, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
