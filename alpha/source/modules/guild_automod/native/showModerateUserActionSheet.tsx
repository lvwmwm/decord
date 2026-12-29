// Module ID: 13068
// Function ID: 13069
// Name: showModerateUserActionSheet
// Dependencies: [5835, 13069, 2128, 2]
// Exports: default

// Module 13068 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13069, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
