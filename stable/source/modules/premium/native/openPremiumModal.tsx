// Module ID: 9159
// Function ID: 9160
// Name: openPremiumModal
// Dependencies: [6188, 9160, 2121, 2]
// Exports: default

// Module 9159 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(9160, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
