// Module ID: 12027
// Function ID: 12028
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5616, 12028, 2124, 2]
// Exports: default

// Module 12027 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12028, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
