// Module ID: 12301
// Function ID: 12302
// Name: showModerateUserActionSheet
// Dependencies: [5645, 12302, 2124, 2]
// Exports: default

// Module 12301 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12302, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
