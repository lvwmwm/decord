// Module ID: 13653
// Function ID: 13654
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5834, 13654, 2128, 2]
// Exports: default

// Module 13653 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13654, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
