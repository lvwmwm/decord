// Module ID: 13089
// Function ID: 13090
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5620, 13090, 2124, 2]
// Exports: default

// Module 13089 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13090, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
