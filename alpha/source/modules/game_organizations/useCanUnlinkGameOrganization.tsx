// Module ID: 21013
// Function ID: 21014
// Name: useCanUnlinkGameOrganization
// Dependencies: [5228, 5222, 5247, 1391, 1071, 504, 2]
// Exports: default

// Module 21013 (useCanUnlinkGameOrganization)
import Constants from "Constants" /* 1071 */;
import GuildMemberStore from "GuildMemberStore" /* 5228 */;
import GuildRoleStore from "GuildRoleStore" /* 5222 */;
import PermissionStore from "PermissionStore" /* 5247 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, currentUser;

const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/game_organizations/useCanUnlinkGameOrganization.tsx");

export default function useCanUnlinkGameOrganization(arg0, id) {
  let closure_0;
  let constants;
  _require = arg0;
  id = id.id;
  const applicationId = id.applicationId;
  const items = [applicationId, GuildRoleStore, PermissionStore, UserStore];
  const items1 = [arg0, id, applicationId];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    id = id.id;
    const ownerId = id.ownerId;
    currentUser = currentUser.getCurrentUser();
    let id1;
    const tmp = id;
    if (currentUser != null) {
      id1 = currentUser.id;
    }
    if (ownerId === id1) {
      return true;
    } else if (PermissionStore.can(constants.ADMINISTRATOR, tmp)) {
      const selfMember = applicationId.getSelfMember(id);
      let flag2;
      if (selfMember != null) {
        const roles = selfMember.roles;
        flag2 = roles.some((item) => {
          const role = GuildRoleStore.getRole(id, item);
          let tags;
          if (role != null) {
            tags = role.tags;
          }
          let prop;
          if (tags != null) {
            prop = tags.game_organization_can_link;
          }
          return null === prop && tags.game_organization_id === id && tags.game_organization_application_id === applicationId;
        });
      }
      if (flag2 == null) {
        flag2 = false;
      }
      return flag2;
    } else {
      return false;
    }
  }, items1);
};
