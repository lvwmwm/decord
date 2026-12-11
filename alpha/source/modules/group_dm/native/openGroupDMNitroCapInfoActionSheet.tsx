// Module ID: 13174
// Function ID: 13175
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5671, 13175, 2125, 2]
// Exports: default

// Module 13174 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13175, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
