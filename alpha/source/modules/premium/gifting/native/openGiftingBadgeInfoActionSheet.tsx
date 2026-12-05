// Module ID: 10341
// Function ID: 10342
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5645, 10342, 2124, 2]
// Exports: default

// Module 10341 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10342, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
