// Module ID: 12074
// Function ID: 12075
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5620, 12075, 2124, 2]
// Exports: default

// Module 12074 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12075, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
