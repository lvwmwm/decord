// Module ID: 19176
// Function ID: 19177
// Name: openJoinRequestActionSheet
// Dependencies: [5740, 19177, 2126, 2]
// Exports: default

// Module 19176 (openJoinRequestActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_member_verification/native/openJoinRequestActionSheet.tsx");

export default function openJoinRequestActionSheet(joinRequest) {
  const openLazy = ActionSheetActionCreatorsDefault.openLazy;
  ActionSheetActionCreatorsDefault;
  const obj = { joinRequest };
  const tmp2 = asyncRequire(19177, dependencyMap.paths);
  openLazy(tmp2, "joinRequestActionSheet" + joinRequest.joinRequestId, obj);
};
