// Module ID: 13164
// Function ID: 13165
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5258, 13165, 2121, 2]
// Exports: default

// Module 13164 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13165, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
