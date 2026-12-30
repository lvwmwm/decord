// Module ID: 10700
// Function ID: 10701
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5835, 10701, 2128, 2]
// Exports: default

// Module 10700 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10701, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
