// Module ID: 12484
// Function ID: 12485
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5736, 12485, 2127, 2]
// Exports: default

// Module 12484 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12485, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
