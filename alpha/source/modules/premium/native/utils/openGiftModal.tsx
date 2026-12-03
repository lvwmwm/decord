// Module ID: 10248
// Function ID: 10249
// Name: utils/openGiftModal
// Dependencies: [5719, 10249, 2123, 2]
// Exports: openGiftModal

// Module 10248 (utils/openGiftModal)
import asyncRequire from "asyncRequire" /* 2123 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/utils/openGiftModal.tsx");

export function openGiftModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(10249, dependencyMap.paths), merged, "gift_modal_key", navigationParams);
}
