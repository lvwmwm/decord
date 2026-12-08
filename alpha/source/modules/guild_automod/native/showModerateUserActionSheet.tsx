// Module ID: 12407
// Function ID: 12408
// Name: showModerateUserActionSheet
// Dependencies: [5620, 12408, 2124, 2]
// Exports: default

// Module 12407 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12408, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
