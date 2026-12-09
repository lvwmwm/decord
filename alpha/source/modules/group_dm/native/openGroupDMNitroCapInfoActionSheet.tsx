// Module ID: 13114
// Function ID: 13115
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5634, 13115, 2125, 2]
// Exports: default

// Module 13114 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13115, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
