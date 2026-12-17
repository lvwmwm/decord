// Module ID: 10592
// Function ID: 10593
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5755, 10593, 2127, 2]
// Exports: default

// Module 10592 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10593, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
