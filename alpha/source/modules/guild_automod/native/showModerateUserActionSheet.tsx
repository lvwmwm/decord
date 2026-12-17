// Module ID: 12719
// Function ID: 12720
// Name: showModerateUserActionSheet
// Dependencies: [5755, 12720, 2127, 2]
// Exports: default

// Module 12719 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12720, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
