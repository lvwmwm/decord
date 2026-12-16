// Module ID: 10580
// Function ID: 10581
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5740, 10581, 2126, 2]
// Exports: default

// Module 10580 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10581, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
