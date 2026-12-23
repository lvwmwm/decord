// Module ID: 10674
// Function ID: 10675
// Name: utils/openGiftModal
// Dependencies: [5973, 10675, 2128, 2]
// Exports: openGiftModal

// Module 10674 (utils/openGiftModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/utils/openGiftModal.tsx");

export function openGiftModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(10675, dependencyMap.paths), merged, "gift_modal_key", navigationParams);
}
