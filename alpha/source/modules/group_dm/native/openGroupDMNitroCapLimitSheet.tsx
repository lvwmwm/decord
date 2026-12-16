// Module ID: 12316
// Function ID: 12317
// Name: openGroupDMNitroCapLimitSheet
// Dependencies: [5740, 12317, 2126, 2]
// Exports: default

// Module 12316 (openGroupDMNitroCapLimitSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapLimitSheet.tsx");

export default function openGroupDMNitroCapLimitSheet(location) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { location };
  obj.openLazy(asyncRequire(12317, dependencyMap.paths), "GroupDMNitroCapLimitSheet", obj2);
};
