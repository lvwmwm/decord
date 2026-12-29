// Module ID: 12729
// Function ID: 12730
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5835, 12730, 2128, 2]
// Exports: default

// Module 12729 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12730, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
