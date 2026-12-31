// Module ID: 12158
// Function ID: 12159
// Name: getGameOrganizationCharacterModeName
// Dependencies: [12152, 12149, 2]
// Exports: default

// Module 12158 (getGameOrganizationCharacterModeName)
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12149 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12152 */;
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
