// Module ID: 12984
// Function ID: 12985
// Name: showModerateUserActionSheet
// Dependencies: [5832, 12985, 2128, 2]
// Exports: default

// Module 12984 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12985, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
