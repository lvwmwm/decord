// Module ID: 13036
// Function ID: 13037
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5616, 13037, 2124, 2]
// Exports: default

// Module 13036 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13037, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
