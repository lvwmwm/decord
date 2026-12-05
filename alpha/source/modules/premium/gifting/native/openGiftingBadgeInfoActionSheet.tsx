// Module ID: 10391
// Function ID: 10392
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5616, 10392, 2124, 2]
// Exports: default

// Module 10391 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10392, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
