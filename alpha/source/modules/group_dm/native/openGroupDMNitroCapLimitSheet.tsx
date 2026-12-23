// Module ID: 12645
// Function ID: 12646
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5834, 12646, 2128, 2]
// Exports: default

// Module 12645 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12646, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
