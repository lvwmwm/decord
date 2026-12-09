// Module ID: 10450
// Function ID: 10451
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5634, 10451, 2125, 2]
// Exports: default

// Module 10450 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10451, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
