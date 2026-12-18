// Module ID: 13417
// Function ID: 13418
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5764, 13418, 2127, 2]
// Exports: default

// Module 13417 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13418, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
