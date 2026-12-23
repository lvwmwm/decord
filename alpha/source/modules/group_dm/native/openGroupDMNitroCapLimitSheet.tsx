// Module ID: 12643
// Function ID: 12644
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5832, 12644, 2128, 2]
// Exports: default

// Module 12643 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12644, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
