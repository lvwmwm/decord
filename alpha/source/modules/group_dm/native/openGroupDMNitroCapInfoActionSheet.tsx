// Module ID: 13731
// Function ID: 13732
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5835, 13732, 2128, 2]
// Exports: default

// Module 13731 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13732, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
