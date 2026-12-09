// Module ID: 12066
// Function ID: 12067
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5619, 12067, 2124, 2]
// Exports: default

// Module 12066 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12067, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
