// Module ID: 12551
// Function ID: 12552
// Name: showModerateUserActionSheet
// Dependencies: [5315, 12552, 2121, 2]
// Exports: default

// Module 12551 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12552, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
