// Module ID: 13157
// Function ID: 13158
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5668, 13158, 2125, 2]
// Exports: default

// Module 13157 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13158, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
