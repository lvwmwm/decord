// Module ID: 12859
// Function ID: 12860
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5835, 12860, 2128, 2]
// Exports: default

// Module 12859 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12860, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
