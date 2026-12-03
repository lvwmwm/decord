// Module ID: 11907
// Function ID: 11908
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5581, 11908, 2123, 2]
// Exports: default

// Module 11907 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(11908, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
