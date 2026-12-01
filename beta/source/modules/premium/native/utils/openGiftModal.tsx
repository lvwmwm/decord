// Module ID: 11115
// Function ID: 11116
// Name: utils/openGiftModal
// Dependencies: [6131, 11116, 2121, 2]
// Exports: openGiftModal

// Module 11115 (utils/openGiftModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6131 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/utils/openGiftModal.tsx");

export function openGiftModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(11116, dependencyMap.paths), merged, "gift_modal_key", navigationParams);
}
