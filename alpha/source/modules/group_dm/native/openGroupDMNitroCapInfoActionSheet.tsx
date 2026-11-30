// Module ID: 13163
// Function ID: 13164
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5258, 13164, 2121, 2]
// Exports: default

// Module 13163 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13164, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
