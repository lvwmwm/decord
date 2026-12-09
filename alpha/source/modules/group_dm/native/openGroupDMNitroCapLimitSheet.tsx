// Module ID: 12109
// Function ID: 12110
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5634, 12110, 2125, 2]
// Exports: default

// Module 12109 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12110, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
