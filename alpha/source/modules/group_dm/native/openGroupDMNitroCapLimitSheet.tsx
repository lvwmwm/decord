// Module ID: 12064
// Function ID: 12065
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5617, 12065, 2124, 2]
// Exports: default

// Module 12064 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12065, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
