// Module ID: 21126
// Function ID: 21127
// Name: openLinkGameOrganizationChannelActionSheet
// Dependencies: [21112, 5832, 21127, 2128, 2]
// Exports: default

// Module 21126 (openLinkGameOrganizationChannelActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21112 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_CHANNEL_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/openLinkGameOrganizationChannelActionSheet.tsx");

export default function openLinkGameOrganizationChannelActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(21127, dependencyMap.paths), closure_3, arg0);
};
