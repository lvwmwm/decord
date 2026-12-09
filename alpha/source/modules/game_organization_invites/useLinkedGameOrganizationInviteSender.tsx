// Module ID: 15366
// Function ID: 15367
// Name: useLinkedGameOrganizationInviteSender
// Dependencies: [19, 10738, 5075, 504, 12133, 12145, 12148, 2]
// Exports: default

// Module 15366 (useLinkedGameOrganizationInviteSender)
import InstantInviteSendStateStore from "InstantInviteSendStateStore" /* 10738 */;
import getGameOrganizationInviteSendStateKeyDefault from "getGameOrganizationInviteSendStateKey" /* 12133 */;
import sendGameOrganizationInviteDefault from "sendGameOrganizationInvite" /* 12145 */;
import showGameOrganizationInviteErrorToastDefault from "showGameOrganizationInviteErrorToast" /* 12148 */;
import react_mod from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5075 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let react = react_mod;
let closure_4 = InstantInviteSendStateStore.useInstantInviteSendStates;
const result = size.fileFinishedImporting("modules/game_organization_invites/useLinkedGameOrganizationInviteSender.tsx");

export default function useLinkedGameOrganizationInviteSender(linkedGuildId, source) {
  let closure_3;
  let items1;
  let items2;
  let stateFromStores;
  _require = linkedGuildId;
  importDefault = source;
  const tmp = stateFromStores;
  let obj = require("get initialized");
  const items = [GuildStore];
  stateFromStores = obj.useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(linkedGuildId);
    let prop;
    if (guild != null) {
      prop = guild.linkedGameOrganization;
    }
    if (prop == null) {
      prop = null;
    }
    return prop;
  });
  let tmp3 = null;
  if (null != stateFromStores) {
    tmp3 = require("getGameOrganizationInviteSendStateKey")(stateFromStores);
  }
  react = tmp3;
  let tmp5 = closure_4((arg0) => {
    let tmp2;
    if (null != closure_3) {
      tmp2 = arg0[tmp];
    }
    return tmp2;
  });
  closure_4 = tmp5;
  const obj2 = {
    getSendState: react.useCallback((arg0) => {
      let tmp2;
      if (closure_4 != null) {
        tmp2 = tmp[arg0];
      }
      if (tmp2 == null) {
        tmp2 = null;
      }
      return tmp2;
    }, items1),
    handleInvite: react.useCallback((arg0) => {
      if (null != stateFromStores) {
        const tmp5 = sendGameOrganizationInviteDefault;
        const obj = { source, linkedGuildId };
        const tmp6 = getGameOrganizationInviteSendStateKeyDefault(stateFromStores);
        tmp5(tmp6, stateFromStores, arg0, showGameOrganizationInviteErrorToastDefault, obj);
      }
    }, items2)
  };
  items1 = [tmp5];
  items2 = [stateFromStores, source, linkedGuildId];
  return obj2;
};
