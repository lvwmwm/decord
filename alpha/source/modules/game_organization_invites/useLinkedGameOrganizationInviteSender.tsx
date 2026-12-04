// Module ID: 15213
// Function ID: 15214
// Name: useLinkedGameOrganizationInviteSender
// Dependencies: [19, 10628, 5089, 504, 11998, 12010, 12013, 2]
// Exports: default

// Module 15213 (useLinkedGameOrganizationInviteSender)
import InstantInviteSendStateStore from "InstantInviteSendStateStore" /* 10628 */;
import getGameOrganizationInviteSendStateKeyDefault from "getGameOrganizationInviteSendStateKey" /* 11998 */;
import sendGameOrganizationInviteDefault from "sendGameOrganizationInvite" /* 12010 */;
import showGameOrganizationInviteErrorToastDefault from "showGameOrganizationInviteErrorToast" /* 12013 */;
import react_mod from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5089 */;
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
