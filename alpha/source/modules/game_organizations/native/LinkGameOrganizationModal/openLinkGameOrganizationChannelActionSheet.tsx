// Module ID: 21173
// Function ID: 21174
// Name: openLinkGameOrganizationChannelActionSheet
// Dependencies: [21159, 5835, 21174, 2128, 2]
// Exports: default

// Module 21173 (openLinkGameOrganizationChannelActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21159 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_CHANNEL_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/openLinkGameOrganizationChannelActionSheet.tsx");

export default function openLinkGameOrganizationChannelActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(21174, dependencyMap.paths), closure_3, arg0);
};
