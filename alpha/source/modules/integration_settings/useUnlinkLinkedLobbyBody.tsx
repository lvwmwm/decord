// Module ID: 20185
// Function ID: 20186
// Name: useUnlinkLinkedLobbyBody
// Dependencies: [5262, 5330, 1071, 504, 15880, 15883, 1114, 2771, 2]
// Exports: default

// Module 20185 (useUnlinkLinkedLobbyBody)
import Constants from "Constants" /* 1071 */;
import _modDef2771 from "module_2771" /* 2771 */;
import useLinkedGameOrganizationDisplayNounDefault from "useLinkedGameOrganizationDisplayNoun" /* 15883 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/integration_settings/useUnlinkLinkedLobbyBody.tsx");

export default function useUnlinkLinkedLobbyBody(guild_id) {
  let formatToPlainStringResult;
  let intl2;
  _require = guild_id;
  let tmp = _require;
  const items = [GuildStore, PermissionStore];
  const items1 = [guild_id];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => {
    const linkedLobby = guild_id.linkedLobby;
    let game_organization_id;
    const tmp = guild_id;
    if (linkedLobby != null) {
      game_organization_id = linkedLobby.game_organization_id;
    }
    const canResult = null != game_organization_id && PermissionStore.can(Permissions.ADMINISTRATOR, GuildStore.getGuild(tmp.guild_id));
    return canResult;
  }, items1);
  guild_id = null;
  const useLinkedGameOrganization = require("useLinkedGameOrganization").useLinkedGameOrganization;
  const tmp4 = require("useLinkedGameOrganization");
  if (stateFromStores) {
    guild_id = guild_id.guild_id;
  }
  const linkedGameOrganization = useLinkedGameOrganization(guild_id);
  const tmp8 = useLinkedGameOrganizationDisplayNounDefault(guild_id.guild_id);
  const intl = tmp(1114).intl;
  if (stateFromStores) {
    const formatToPlainString = intl.formatToPlainString;
    const obj2 = { displayNoun: tmp8, settingsSectionName: intl2.string(_modDef2771.SwOlOR) };
    const TExcy7 = tmp7(2771).TExcy7;
    intl2 = tmp(1114).intl;
    formatToPlainStringResult = formatToPlainString(TExcy7, obj2);
  } else {
    formatToPlainStringResult = intl.string(tmp(1114).t.PX425m);
  }
  return formatToPlainStringResult;
};
