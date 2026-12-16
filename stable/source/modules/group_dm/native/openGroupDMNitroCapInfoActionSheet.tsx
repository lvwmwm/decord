// Module ID: 13081
// Function ID: 13082
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5619, 13082, 2124, 2]
// Exports: default

// Module 13081 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13082, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
