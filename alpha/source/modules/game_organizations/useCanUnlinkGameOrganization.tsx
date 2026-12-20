// Module ID: 21020
// Function ID: 21021
// Name: useCanUnlinkGameOrganization
// Dependencies: [5212, 5206, 5231, 1391, 1071, 504, 20956, 2]
// Exports: default

// Module 21020 (useCanUnlinkGameOrganization)
import Constants from "Constants" /* 1071 */;
import isGameOrganizationRole from "isGameOrganizationRole" /* 20956 */;
import GuildMemberStore from "GuildMemberStore" /* 5212 */;
import GuildRoleStore from "GuildRoleStore" /* 5206 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, currentUser;

const Permissions = Constants.Permissions;
let result = size.fileFinishedImporting("modules/game_organizations/useCanUnlinkGameOrganization.tsx");

export default function useCanUnlinkGameOrganization(arg0, id) {
  let closure_0;
  let constants;
  _require = arg0;
  id = id.id;
  const applicationId = id.applicationId;
  let obj = require("get initialized");
  const items = [applicationId, GuildRoleStore, PermissionStore, UserStore];
  const items1 = [arg0, id, applicationId];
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
          let prop;
          if (role != null) {
            prop = role.tags.game_organization_can_link;
          }
          let result = null === prop;
          if (result) {
            const obj2 = { id, applicationId };
            const obj = isGameOrganizationRole;
            result = obj.isRoleFromGameOrganization(role, obj2);
          }
          return result;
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
