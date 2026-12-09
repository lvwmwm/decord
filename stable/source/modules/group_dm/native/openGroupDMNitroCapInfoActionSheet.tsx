// Module ID: 13222
// Function ID: 13223
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5315, 13223, 2121, 2]
// Exports: default

// Module 13222 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13223, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
