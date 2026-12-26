// Module ID: 20860
// Function ID: 20861
// Name: showGdmBlockedUserModal
// Dependencies: [5834, 20861, 2128, 2]
// Exports: showGdmBlockedUserModal

// Module 20860 (showGdmBlockedUserModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/shared_space_warnings/show_gdm_modal/showGdmBlockedUserModal.native.tsx");

export function showGdmBlockedUserModal(arg0) {
  let blockedUserIds;
  let channelId;
  let ignoredUserIds;
  ({ channelId, blockedUserIds, ignoredUserIds } = arg0);
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(20861, dependencyMap.paths), "gdm_blocked_user_action_sheet", { channelId, blockedUserIds, ignoredUserIds });
}
