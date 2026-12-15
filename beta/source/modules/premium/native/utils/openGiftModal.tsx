// Module ID: 10478
// Function ID: 10479
// Name: utils/openGiftModal
// Dependencies: [5809, 10479, 2125, 2]
// Exports: openGiftModal

// Module 10478 (utils/openGiftModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/utils/openGiftModal.tsx");

export function openGiftModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(10479, dependencyMap.paths), merged, "gift_modal_key", navigationParams);
}
