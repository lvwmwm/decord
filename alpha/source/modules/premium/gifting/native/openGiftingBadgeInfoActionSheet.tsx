// Module ID: 10273
// Function ID: 10274
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5581, 10274, 2123, 2]
// Exports: default

// Module 10273 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10274, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
