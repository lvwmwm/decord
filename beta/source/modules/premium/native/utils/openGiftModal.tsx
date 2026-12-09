// Module ID: 10404
// Function ID: 10405
// Name: utils/openGiftModal
// Dependencies: [5757, 10405, 2124, 2]
// Exports: openGiftModal

// Module 10404 (utils/openGiftModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/utils/openGiftModal.tsx");

export function openGiftModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(10405, dependencyMap.paths), merged, "gift_modal_key", navigationParams);
}
