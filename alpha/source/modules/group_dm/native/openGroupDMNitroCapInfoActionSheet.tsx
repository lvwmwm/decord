// Module ID: 13661
// Function ID: 13662
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5834, 13662, 2128, 2]
// Exports: default

// Module 13661 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13662, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
