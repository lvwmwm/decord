// Module ID: 12653
// Function ID: 12654
// Name: showModerateUserActionSheet
// Dependencies: [5740, 12654, 2126, 2]
// Exports: default

// Module 12653 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12654, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
