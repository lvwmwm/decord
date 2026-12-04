// Module ID: 11974
// Function ID: 11975
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5645, 11975, 2124, 2]
// Exports: default

// Module 11974 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(11975, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
