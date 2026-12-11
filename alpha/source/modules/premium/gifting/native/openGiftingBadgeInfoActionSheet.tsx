// Module ID: 10495
// Function ID: 10496
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5671, 10496, 2125, 2]
// Exports: default

// Module 10495 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10496, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
