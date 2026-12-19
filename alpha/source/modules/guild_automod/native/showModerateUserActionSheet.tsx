// Module ID: 12823
// Function ID: 12824
// Name: showModerateUserActionSheet
// Dependencies: [5736, 12824, 2127, 2]
// Exports: default

// Module 12823 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12824, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
