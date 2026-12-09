// Module ID: 12443
// Function ID: 12444
// Name: showModerateUserActionSheet
// Dependencies: [5634, 12444, 2125, 2]
// Exports: default

// Module 12443 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12444, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
