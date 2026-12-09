// Module ID: 12399
// Function ID: 12400
// Name: showModerateUserActionSheet
// Dependencies: [5619, 12400, 2124, 2]
// Exports: default

// Module 12399 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12400, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
