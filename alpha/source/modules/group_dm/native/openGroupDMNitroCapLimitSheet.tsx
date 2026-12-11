// Module ID: 12167
// Function ID: 12168
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5671, 12168, 2125, 2]
// Exports: default

// Module 12167 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12168, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
