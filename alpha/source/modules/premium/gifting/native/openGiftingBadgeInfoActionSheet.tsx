// Module ID: 10702
// Function ID: 10703
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5835, 10703, 2128, 2]
// Exports: default

// Module 10702 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10703, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
