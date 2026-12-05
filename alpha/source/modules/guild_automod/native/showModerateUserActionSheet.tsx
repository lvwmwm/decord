// Module ID: 12353
// Function ID: 12354
// Name: showModerateUserActionSheet
// Dependencies: [5616, 12354, 2124, 2]
// Exports: default

// Module 12353 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12354, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
