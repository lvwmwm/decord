// Module ID: 10429
// Function ID: 10430
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5619, 10430, 2124, 2]
// Exports: default

// Module 10429 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10430, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
