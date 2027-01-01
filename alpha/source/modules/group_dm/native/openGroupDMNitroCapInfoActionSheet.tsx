// Module ID: 13855
// Function ID: 13856
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5835, 13856, 2128, 2]
// Exports: default

// Module 13855 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13856, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
