// Module ID: 13328
// Function ID: 13329
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5740, 13329, 2126, 2]
// Exports: default

// Module 13328 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13329, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
