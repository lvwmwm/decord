// Module ID: 13489
// Function ID: 13490
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5736, 13490, 2127, 2]
// Exports: default

// Module 13489 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13490, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
