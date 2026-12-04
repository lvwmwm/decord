// Module ID: 11214
// Function ID: 11215
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5315, 11215, 2121, 2]
// Exports: default

// Module 11214 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11215, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
