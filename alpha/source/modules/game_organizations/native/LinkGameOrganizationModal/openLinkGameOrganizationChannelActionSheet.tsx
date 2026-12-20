// Module ID: 20999
// Function ID: 21000
// Name: openLinkGameOrganizationChannelActionSheet
// Dependencies: [20985, 5736, 21000, 2127, 2]
// Exports: default

// Module 20999 (openLinkGameOrganizationChannelActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20985 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_CHANNEL_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/openLinkGameOrganizationChannelActionSheet.tsx");

export default function openLinkGameOrganizationChannelActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(21000, dependencyMap.paths), closure_3, arg0);
};
