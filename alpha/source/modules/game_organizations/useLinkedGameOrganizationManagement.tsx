// Module ID: 21019
// Function ID: 21020
// Name: useLinkedGameOrganizationManagement
// Dependencies: [19, 5230, 5206, 5231, 5241, 1391, 1071, 7740, 12509, 21020, 504, 20759, 20956, 5924, 2]
// Exports: default

// Module 21019 (useLinkedGameOrganizationManagement)
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import GuildChannelStore from "GuildChannelStore" /* 5230 */;
import GuildRoleStore from "GuildRoleStore" /* 5206 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import RelationshipStore from "RelationshipStore" /* 5241 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const useMemo = react.useMemo;
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/game_organizations/useLinkedGameOrganizationManagement.tsx");

export default function useLinkedGameOrganizationManagement(id, id2) {
  let items6;
  let stateFromStoresArray1;
  _require = id;
  id = id.id;
  id2 = id2.id;
  const applicationId = id2.applicationId;
  let obj = require("useGetOrFetchApplications");
  const getOrFetchApplication = obj.useGetOrFetchApplication(applicationId);
  const tmp2 = id(id2[8])(applicationId);
  const tmp3 = id(id2[9])(id, id2);
  let obj2 = require("get initialized");
  const items = [PermissionStore];
  const items1 = [id];
  const stateFromStores = obj2.useStateFromStores(items, () => PermissionStore.can(Permissions.MANAGE_ROLES, id), items1);
  const obj3 = require("useChannelsAllowedToUnlink");
  const items2 = [GuildRoleStore];
  const items3 = [id, id2, applicationId];
  const tmp5 = obj3.useChannelsAllowedToUnlink(id).length > 0;
  const obj4 = require("get initialized");
  const stateFromStoresArray = obj4.useStateFromStoresArray(items2, () => {
    const sortedRoles = GuildRoleStore.getSortedRoles(id);
    return sortedRoles.filter((item) => {
      const obj = closure_0(id2[12]);
      const obj2 = { id, applicationId };
      return obj.isRoleFromGameOrganization(item, obj2);
    });
  }, items3);
  const items4 = [stateFromStoresArray1];
  const items5 = [id, id2, applicationId];
  const obj5 = require("get initialized");
  stateFromStoresArray1 = obj5.useStateFromStoresArray(items4, () => {
    const selectableChannels = GuildChannelStore.getSelectableChannels(id);
    const mapped = selectableChannels.map((channel) => channel.channel);
    return mapped.filter((linkedLobby) => {
      linkedLobby = linkedLobby.linkedLobby;
      let application_id;
      if (linkedLobby != null) {
        application_id = linkedLobby.application_id;
      }
      return application_id === applicationId && linkedLobby.game_organization_id === id2;
    });
  }, items5);
  const obj6 = {
    application: getOrFetchApplication,
    game: tmp2,
    canUnlink: tmp3,
    canManageRoles: stateFromStores,
    canManageLinkedChannels: tmp5,
    roles: stateFromStoresArray,
    channelLinks: applicationId(() => stateFromStoresArray1.map((id) => {
      let lobby_name;
      let obj2;
      const obj = { id: id.id, channelName: obj2.computeChannelName(id, closure_1_8, closure_1_7), chatName: lobby_name };
      const linkedLobby = id.linkedLobby;
      lobby_name = undefined;
      obj2 = id(id2[13]);
      if (linkedLobby != null) {
        lobby_name = linkedLobby.lobby_name;
      }
      if (lobby_name == null) {
        lobby_name = null;
      }
      return obj;
    }), items6)
  };
  items6 = [stateFromStoresArray1];
  return obj6;
};
