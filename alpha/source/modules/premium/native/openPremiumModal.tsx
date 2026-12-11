// Module ID: 10236
// Function ID: 10237
// Name: openPremiumModal
// Dependencies: [5806, 10237, 2125, 2]
// Exports: default

// Module 10236 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10237, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
