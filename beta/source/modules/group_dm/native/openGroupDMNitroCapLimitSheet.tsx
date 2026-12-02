// Module ID: 12170
// Function ID: 12171
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5315, 12171, 2121, 2]
// Exports: default

// Module 12170 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12171, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
