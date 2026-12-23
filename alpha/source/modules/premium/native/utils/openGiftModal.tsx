// Module ID: 10672
// Function ID: 10673
// Name: utils/openGiftModal
// Dependencies: [5971, 10673, 2128, 2]
// Exports: openGiftModal

// Module 10672 (utils/openGiftModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/utils/openGiftModal.tsx");

export function openGiftModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(10673, dependencyMap.paths), merged, "gift_modal_key", navigationParams);
}
