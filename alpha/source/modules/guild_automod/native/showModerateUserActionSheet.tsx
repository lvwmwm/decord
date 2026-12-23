// Module ID: 12986
// Function ID: 12987
// Name: showModerateUserActionSheet
// Dependencies: [5834, 12987, 2128, 2]
// Exports: default

// Module 12986 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12987, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
