// Module ID: 13844
// Function ID: 13845
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5835, 13845, 2128, 2]
// Exports: default

// Module 13844 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13845, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
