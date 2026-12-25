// Module ID: 21144
// Function ID: 21145
// Name: openLinkGameOrganizationChannelActionSheet
// Dependencies: [21130, 5834, 21145, 2128, 2]
// Exports: default

// Module 21144 (openLinkGameOrganizationChannelActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21130 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_CHANNEL_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/openLinkGameOrganizationChannelActionSheet.tsx");

export default function openLinkGameOrganizationChannelActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(21145, dependencyMap.paths), closure_3, arg0);
};
