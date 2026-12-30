// Module ID: 13749
// Function ID: 13750
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5835, 13750, 2128, 2]
// Exports: default

// Module 13749 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13750, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
