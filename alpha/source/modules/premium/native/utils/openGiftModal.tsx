// Module ID: 10585
// Function ID: 10586
// Name: utils/openGiftModal
// Dependencies: [5903, 10586, 2127, 2]
// Exports: openGiftModal

// Module 10585 (utils/openGiftModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/utils/openGiftModal.tsx");

export function openGiftModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(10586, dependencyMap.paths), merged, "gift_modal_key", navigationParams);
}
