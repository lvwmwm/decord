// Module ID: 12870
// Function ID: 12871
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5835, 12871, 2128, 2]
// Exports: default

// Module 12870 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12871, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
