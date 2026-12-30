// Module ID: 10450
// Function ID: 10451
// Name: openPremiumModal
// Dependencies: [5974, 10451, 2128, 2]
// Exports: default

// Module 10450 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10451, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
