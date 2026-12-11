// Module ID: 12486
// Function ID: 12487
// Name: showModerateUserActionSheet
// Dependencies: [5668, 12487, 2125, 2]
// Exports: default

// Module 12486 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12487, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
