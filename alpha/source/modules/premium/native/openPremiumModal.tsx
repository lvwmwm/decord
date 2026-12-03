// Module ID: 10030
// Function ID: 10031
// Name: openPremiumModal
// Dependencies: [5719, 10031, 2123, 2]
// Exports: default

// Module 10030 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2123 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10031, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
