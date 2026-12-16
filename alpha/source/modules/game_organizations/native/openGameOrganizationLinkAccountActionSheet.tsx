// Module ID: 20956
// Function ID: 20957
// Name: openGameOrganizationLinkAccountActionSheet
// Dependencies: [20944, 5740, 12528, 2126, 2]
// Exports: default

// Module 20956 (openGameOrganizationLinkAccountActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20944 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_ACCOUNT_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkAccountActionSheet.tsx");

export default function openGameOrganizationLinkAccountActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12528, dependencyMap.paths), closure_3, arg0);
};
