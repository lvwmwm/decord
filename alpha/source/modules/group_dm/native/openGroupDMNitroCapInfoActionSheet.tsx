// Module ID: 13189
// Function ID: 13190
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5671, 13190, 2125, 2]
// Exports: default

// Module 13189 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13190, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
