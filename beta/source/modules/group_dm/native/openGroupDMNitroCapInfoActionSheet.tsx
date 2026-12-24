// Module ID: 13651
// Function ID: 13652
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5832, 13652, 2128, 2]
// Exports: default

// Module 13651 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13652, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
