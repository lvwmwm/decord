// Module ID: 12486
// Function ID: 12487
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5736, 12487, 2127, 2]
// Exports: default

// Module 12486 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12487, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
