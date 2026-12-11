// Module ID: 12155
// Function ID: 12156
// Name: InvitableGameOrganizationStore
// Dependencies: [1071, 11568, 11569, 504, 572, 2]

// Module 12155 (InvitableGameOrganizationStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import GameOrganizationModels from "GameOrganizationModels" /* 11568 */;
import fromServerGameOrganization from "fromServerGameOrganization" /* 11569 */;
import size from "module_2" /* 2 */;

function fromServerInvitableGameOrganization(game_organization) {
  let obj2;
  let obj3;
  const obj = { organization: obj2.gameOrganizationFromServer(game_organization.game_organization), application: obj3.fromServerGameOrganizationApplication(game_organization.application) };
  obj2 = GameOrganizationModels;
  obj3 = fromServerGameOrganization;
  return obj;
}
const QueryIds = Constants.QueryIds;
let closure_3 = [];
const map = new Map();
let c5 = null;
const Store = get_initializedDefault.Store;
class InvitableGameOrganizationStore extends Store {
  getInvitableGameOrganizations(guildIds) {
    let value;
    const result = QueryIds.INVITABLE_GAME_ORGANIZATIONS(guildIds);
    if (null == result) {
      value = closure_3;
    } else {
      value = map.get(result);
      if (value == null) {
        value = c5;
      }
    }
    return value;
  }
}
const prototype = InvitableGameOrganizationStore.prototype;
InvitableGameOrganizationStore.displayName = "InvitableGameOrganizationStore";
let obj = {
  INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function handleFetchSuccess(gameOrganizations) {
    gameOrganizations = gameOrganizations.gameOrganizations;
    const result = QueryIds.INVITABLE_GAME_ORGANIZATIONS(gameOrganizations.guildIds);
    if (null == result) {
      return false;
    } else {
      c5 = gameOrganizations.map(fromServerInvitableGameOrganization);
      const result1 = map.set(result, c5);
    }
  },
  LOGOUT: function handleLogout() {
    if (null == c5) {
      return false;
    } else {
      map.clear();
      c5 = null;
    }
  }
};
const invitableGameOrganizationStore = new InvitableGameOrganizationStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/game_organization_invites/InvitableGameOrganizationStore.tsx");

export default invitableGameOrganizationStore;
