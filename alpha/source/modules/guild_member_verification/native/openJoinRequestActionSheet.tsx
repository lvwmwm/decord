// Module ID: 19219
// Function ID: 19220
// Name: openJoinRequestActionSheet
// Dependencies: [5755, 19220, 2127, 2]
// Exports: default

// Module 19219 (openJoinRequestActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_member_verification/native/openJoinRequestActionSheet.tsx");

export default function openJoinRequestActionSheet(joinRequest) {
  const openLazy = ActionSheetActionCreatorsDefault.openLazy;
  ActionSheetActionCreatorsDefault;
  const obj = { joinRequest };
  const tmp2 = asyncRequire(19220, dependencyMap.paths);
  openLazy(tmp2, "joinRequestActionSheet" + joinRequest.joinRequestId, obj);
};
