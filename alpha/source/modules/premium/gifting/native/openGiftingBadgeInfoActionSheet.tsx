// Module ID: 10701
// Function ID: 10702
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5834, 10702, 2128, 2]
// Exports: default

// Module 10701 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10702, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
