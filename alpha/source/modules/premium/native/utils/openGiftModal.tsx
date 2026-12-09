// Module ID: 10425
// Function ID: 10426
// Name: utils/openGiftModal
// Dependencies: [5772, 10426, 2125, 2]
// Exports: openGiftModal

// Module 10425 (utils/openGiftModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/utils/openGiftModal.tsx");

export function openGiftModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(10426, dependencyMap.paths), merged, "gift_modal_key", navigationParams);
}
