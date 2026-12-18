// Module ID: 12357
// Function ID: 12358
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5764, 12358, 2127, 2]
// Exports: default

// Module 12357 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12358, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
