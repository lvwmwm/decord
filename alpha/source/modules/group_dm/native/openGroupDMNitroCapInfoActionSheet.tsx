// Module ID: 12909
// Function ID: 12910
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5581, 12910, 2123, 2]
// Exports: default

// Module 12909 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12910, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
