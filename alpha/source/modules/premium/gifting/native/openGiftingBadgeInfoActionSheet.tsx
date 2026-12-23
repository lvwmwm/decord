// Module ID: 10698
// Function ID: 10699
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5834, 10699, 2128, 2]
// Exports: default

// Module 10698 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10699, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
