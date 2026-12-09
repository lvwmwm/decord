// Module ID: 12098
// Function ID: 12099
// Name: useGameOrganizationInvitePicker
// Dependencies: [19, 1389, 504, 12053, 12099, 12088, 12100, 12103, 2]
// Exports: default

// Module 12098 (useGameOrganizationInvitePicker)
import getGameOrganizationInviteSendStateKey from "getGameOrganizationInviteSendStateKey" /* 12088 */;
import groupInvitableGameOrganizationsByApplicationDefault from "groupInvitableGameOrganizationsByApplication" /* 12099 */;
import sendGameOrganizationInviteDefault from "sendGameOrganizationInvite" /* 12100 */;
import showGameOrganizationInviteErrorToastDefault from "showGameOrganizationInviteErrorToast" /* 12103 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const getGameOrganizationInviteSendStateKeyDefault = getGameOrganizationInviteSendStateKey;
let _require, importDefault;

let result = size.fileFinishedImporting("modules/game_organization_invites/useGameOrganizationInvitePicker.tsx");

export default function useGameOrganizationInvitePicker(arg0, source) {
  let closure_0;
  let stateFromStores;
  _require = arg0;
  importDefault = source;
  let obj = require("get initialized");
  const items = [UserStore];
  stateFromStores = obj.useStateFromStores(items, () => UserStore.getUser(closure_0));
  let tmp2 = require("useInvitableGameOrganizations")("game_organization_invite_picker");
  const data = tmp2.data;
  const items1 = [data];
  const error = tmp2.error;
  const items2 = [stateFromStores, source];
  const memo = data.useMemo(() => {
    let tmp2 = null;
    if (null != data) {
      tmp2 = groupInvitableGameOrganizationsByApplicationDefault(tmp);
    }
    return tmp2;
  }, items1);
  let obj2 = {
    user: stateFromStores,
    groups: memo,
    error,
    handleInvite: data.useCallback((guildId) => {
      if (null != stateFromStores) {
        const obj = getGameOrganizationInviteSendStateKey;
        const result = obj.toLinkedGameOrganization(guildId);
        const tmp7 = sendGameOrganizationInviteDefault;
        const obj2 = { source, linkedGuildId: guildId.guildId };
        const tmp8 = getGameOrganizationInviteSendStateKeyDefault(result);
        tmp7(tmp8, result, stateFromStores, showGameOrganizationInviteErrorToastDefault, obj2);
      }
    }, items2)
  };
  return obj2;
};
