// Module ID: 13488
// Function ID: 13489
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5736, 13489, 2127, 2]
// Exports: default

// Module 13488 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13489, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
