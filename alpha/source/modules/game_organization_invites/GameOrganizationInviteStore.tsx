// Module ID: 11516
// Function ID: 11517
// Name: GameOrganizationInviteStore
// Dependencies: [11517, 11518, 11519, 504, 572, 2]

// Module 11516 (GameOrganizationInviteStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11517 */;
import GameOrganizationModels from "GameOrganizationModels" /* 11518 */;
import fromServerGameOrganization from "fromServerGameOrganization" /* 11519 */;
import size from "module_2" /* 2 */;

const constants = GameOrganizationInviteConstants.GameOrganizationInviteStates;
let map = new Map();
let set = new Set();
const Store = get_initializedDefault.Store;
class GameOrganizationInviteStore extends Store {
  getInvite(arg0) {
    let value = map.get(arg0);
    if (value == null) {
      value = null;
    }
    return value;
  }
  getInvites() {
    return map;
  }
  isJoinFlowPending(code) {
    return set.has(code);
  }
  getPendingJoinFlowCodes() {
    return set;
  }
}
const prototype = GameOrganizationInviteStore.prototype;
GameOrganizationInviteStore.displayName = "GameOrganizationInviteStore";
let obj = {
  GAME_ORGANIZATION_INVITE_RESOLVE: function handleResolve(code) {
    code = code.code;
    if (map.has(code)) {
      return false;
    } else {
      const _Map = Map;
      const self = this;
      const self2 = this;
      map = new Map(map);
      const obj = { code, state: constants.RESOLVING };
      const result = map.set(code, obj);
    }
  },
  GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS: function handleResolveSuccess(invite) {
    let application;
    let game_organization;
    let guild;
    let obj2;
    let obj3;
    let obj4;
    invite = invite.invite;
    const code = invite.code;
    map = new Map(map);
    const obj = { code: invite.code, state: constants.RESOLVED, inviterId: invite.inviter_id, accepted: invite.accepted, guildId: invite.guild.id, organization: obj2.gameOrganizationFromServer(game_organization), application: obj3.fromServerGameOrganizationApplication(application), linkedGuild: obj4.fromServerGameOrganizationGuild(guild) };
    set = map.set;
    ({ game_organization, application, guild } = invite);
    obj2 = GameOrganizationModels;
    obj3 = fromServerGameOrganization;
    obj4 = fromServerGameOrganization;
    const result = set(code, obj);
  },
  GAME_ORGANIZATION_INVITE_RESOLVE_FAILURE: function handleResolveFailure(arg0) {
    let code;
    let error;
    ({ code, error } = arg0);
    const value = map.get(code);
    let state;
    if (value != null) {
      state = value.state;
    }
    const tmp3 = constants;
    if (state === constants.RESOLVED) {
      if (404 !== error.status) {
        return false;
      }
    }
    map = new Map(map);
    const obj = { code, state: tmp3.ERROR, error };
    const result = map.set(code, obj);
  },
  GAME_ORGANIZATION_INVITE_ACCEPT_SUCCESS: function handleAcceptSuccess(code) {
    code = code.code;
    const value = map.get(code);
    let state;
    if (value != null) {
      state = value.state;
    }
    if (state !== constants.RESOLVED) {
      return false;
    } else {
      const _Map = Map;
      const self = this;
      const self2 = this;
      map = new Map(map);
      const obj = { accepted: true };
      set = map.set;
      const merged = Object.assign(value);
      const result = set(code, obj);
    }
  },
  GAME_ORGANIZATION_JOIN_FLOW_PENDING: function handleJoinFlowPending(arg0) {
    let code;
    let pending;
    ({ code, pending } = arg0);
    if (set.has(code) === pending) {
      return false;
    } else {
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set(set);
      if (pending) {
        set.add(code);
      } else {
        set.delete(code);
      }
    }
  }
};
const gameOrganizationInviteStore = new GameOrganizationInviteStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/game_organization_invites/GameOrganizationInviteStore.tsx");

export default gameOrganizationInviteStore;
