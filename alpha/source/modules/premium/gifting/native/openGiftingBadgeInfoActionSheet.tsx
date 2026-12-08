// Module ID: 10437
// Function ID: 10438
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5620, 10438, 2124, 2]
// Exports: default

// Module 10437 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10438, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
