// Module ID: 10486
// Function ID: 10487
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5668, 10487, 2125, 2]
// Exports: default

// Module 10486 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10487, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
