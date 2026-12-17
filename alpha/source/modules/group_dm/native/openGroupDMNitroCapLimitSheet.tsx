// Module ID: 12327
// Function ID: 12328
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5755, 12328, 2127, 2]
// Exports: default

// Module 12327 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12328, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
