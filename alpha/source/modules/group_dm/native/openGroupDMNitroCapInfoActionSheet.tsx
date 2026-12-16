// Module ID: 13326
// Function ID: 13327
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5740, 13327, 2126, 2]
// Exports: default

// Module 13326 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13327, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
