// Module ID: 10610
// Function ID: 10611
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5764, 10611, 2127, 2]
// Exports: default

// Module 10610 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10611, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
