// Module ID: 10427
// Function ID: 10428
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5617, 10428, 2124, 2]
// Exports: default

// Module 10427 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10428, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
