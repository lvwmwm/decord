// Module ID: 10583
// Function ID: 10584
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5736, 10584, 2127, 2]
// Exports: default

// Module 10583 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10584, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
