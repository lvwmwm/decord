// Module ID: 10245
// Function ID: 10246
// Name: openPremiumModal
// Dependencies: [5809, 10246, 2125, 2]
// Exports: default

// Module 10245 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10246, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
