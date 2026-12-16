// Module ID: 10582
// Function ID: 10583
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5740, 10583, 2126, 2]
// Exports: default

// Module 10582 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10583, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
