// Module ID: 13663
// Function ID: 13664
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5834, 13664, 2128, 2]
// Exports: default

// Module 13663 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13664, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
