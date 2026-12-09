// Module ID: 12397
// Function ID: 12398
// Name: showModerateUserActionSheet
// Dependencies: [5617, 12398, 2124, 2]
// Exports: default

// Module 12397 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12398, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
