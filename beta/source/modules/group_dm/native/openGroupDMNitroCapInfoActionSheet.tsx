// Module ID: 13079
// Function ID: 13080
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5617, 13080, 2124, 2]
// Exports: default

// Module 13079 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13080, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
