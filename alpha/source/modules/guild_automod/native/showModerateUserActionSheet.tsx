// Module ID: 12749
// Function ID: 12750
// Name: showModerateUserActionSheet
// Dependencies: [5764, 12750, 2127, 2]
// Exports: default

// Module 12749 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12750, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
