// Module ID: 11975
// Function ID: 11976
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5645, 11976, 2124, 2]
// Exports: default

// Module 11975 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(11976, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
