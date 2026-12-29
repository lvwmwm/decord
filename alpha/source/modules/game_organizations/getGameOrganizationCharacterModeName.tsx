// Module ID: 12023
// Function ID: 12024
// Name: getGameOrganizationCharacterModeName
// Dependencies: [12017, 12014, 2]
// Exports: default

// Module 12023 (getGameOrganizationCharacterModeName)
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12014 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12017 */;
import size from "module_2" /* 2 */;

let closure_1 = GameOrganizationInviteConstants.GameOrganizationCharacterMode;
const result = size.fileFinishedImporting("modules/game_organizations/getGameOrganizationCharacterModeName.tsx");

export default function getGameOrganizationCharacterModeName(arg0) {
  if (null != arg0) {
    const configs = GameOrganizationApplicationConfigStore.getConfigs();
    const value = configs.get(arg0);
    let tmp3;
    if (null != value) {
      tmp3 = closure_1[value.characterMode];
    }
    return tmp3;
  }
};
