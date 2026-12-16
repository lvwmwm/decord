// Module ID: 10555
// Function ID: 10556
// Name: utils/openGiftModal
// Dependencies: [5878, 10556, 2126, 2]
// Exports: openGiftModal

// Module 10555 (utils/openGiftModal)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/utils/openGiftModal.tsx");

export function openGiftModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(10556, dependencyMap.paths), merged, "gift_modal_key", navigationParams);
}
