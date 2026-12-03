// Module ID: 12233
// Function ID: 12234
// Name: showModerateUserActionSheet
// Dependencies: [5581, 12234, 2123, 2]
// Exports: default

// Module 12233 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12234, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
