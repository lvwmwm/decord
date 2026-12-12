// Module ID: 12183
// Function ID: 12184
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5671, 12184, 2125, 2]
// Exports: default

// Module 12183 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12184, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
