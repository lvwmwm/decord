// Module ID: 12503
// Function ID: 12504
// Name: showModerateUserActionSheet
// Dependencies: [5671, 12504, 2125, 2]
// Exports: default

// Module 12503 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12504, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
