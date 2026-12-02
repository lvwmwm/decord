// Module ID: 11172
// Function ID: 11173
// Name: utils/openGiftModal
// Dependencies: [6188, 11173, 2121, 2]
// Exports: openGiftModal

// Module 11172 (utils/openGiftModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/utils/openGiftModal.tsx");

export function openGiftModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(11173, dependencyMap.paths), merged, "gift_modal_key", navigationParams);
}
