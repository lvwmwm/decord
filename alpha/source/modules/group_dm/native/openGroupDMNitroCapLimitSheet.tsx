// Module ID: 12152
// Function ID: 12153
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5668, 12153, 2125, 2]
// Exports: default

// Module 12152 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12153, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
