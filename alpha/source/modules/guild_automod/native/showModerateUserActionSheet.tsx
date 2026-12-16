// Module ID: 12651
// Function ID: 12652
// Name: showModerateUserActionSheet
// Dependencies: [5740, 12652, 2126, 2]
// Exports: default

// Module 12651 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12652, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
