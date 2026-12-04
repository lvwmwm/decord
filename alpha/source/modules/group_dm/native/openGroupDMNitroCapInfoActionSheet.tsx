// Module ID: 12976
// Function ID: 12977
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5645, 12977, 2124, 2]
// Exports: default

// Module 12976 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12977, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
