// Module ID: 13086
// Function ID: 13087
// Name: showModerateUserActionSheet
// Dependencies: [5835, 13087, 2128, 2]
// Exports: default

// Module 13086 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13087, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
