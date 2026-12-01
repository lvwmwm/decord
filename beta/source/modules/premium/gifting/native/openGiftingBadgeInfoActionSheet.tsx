// Module ID: 11156
// Function ID: 11157
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5258, 11157, 2121, 2]
// Exports: default

// Module 11156 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11157, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
