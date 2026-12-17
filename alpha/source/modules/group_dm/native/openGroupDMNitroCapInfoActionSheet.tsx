// Module ID: 13394
// Function ID: 13395
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5755, 13395, 2127, 2]
// Exports: default

// Module 13394 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13395, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
