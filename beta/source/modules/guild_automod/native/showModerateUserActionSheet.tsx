// Module ID: 12494
// Function ID: 12495
// Name: showModerateUserActionSheet
// Dependencies: [5258, 12495, 2121, 2]
// Exports: default

// Module 12494 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12495, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
