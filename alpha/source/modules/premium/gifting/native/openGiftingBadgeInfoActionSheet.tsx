// Module ID: 10340
// Function ID: 10341
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5645, 10341, 2124, 2]
// Exports: default

// Module 10340 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10341, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
