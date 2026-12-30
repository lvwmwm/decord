// Module ID: 12881
// Function ID: 12882
// Name: useGameOrganizationCharacterModeName
// Dependencies: [12035, 12032, 504, 2]
// Exports: default

// Module 12881 (useGameOrganizationCharacterModeName)
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12032 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12035 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let closure_3 = GameOrganizationInviteConstants.GameOrganizationCharacterMode;
const result = size.fileFinishedImporting("modules/game_organizations/useGameOrganizationCharacterModeName.tsx");

export default function useGameOrganizationCharacterModeName(arg0) {
  let closure_0;
  _require = arg0;
  const items = [GameOrganizationApplicationConfigStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => {
    let value;
    if (null != closure_0) {
      const configs = GameOrganizationApplicationConfigStore.getConfigs();
      value = configs.get(tmp);
    }
    return value;
  }, items1);
  let tmp2;
  if (null != stateFromStores) {
    tmp2 = closure_3[stateFromStores.characterMode];
  }
  return tmp2;
};
