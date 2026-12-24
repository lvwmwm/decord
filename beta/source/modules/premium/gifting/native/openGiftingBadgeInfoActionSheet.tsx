// Module ID: 10696
// Function ID: 10697
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5832, 10697, 2128, 2]
// Exports: default

// Module 10696 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10697, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
