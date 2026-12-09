// Module ID: 5823
// Function ID: 5824
// Name: InviteStore
// Dependencies: [1071, 5824, 504, 572, 2]

// Module 5823 (InviteStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import InviteCodeUtils from "InviteCodeUtils" /* 5824 */;
import size from "module_2" /* 2 */;

function updateInvite(code, fn) {
  let obj3;
  let str = code;
  if (code == null) {
    str = "";
  }
  set.delete(str);
  const obj = InviteCodeUtils;
  const result = obj.parseExtraDataFromInviteKey(str);
  const value = map.get(str);
  if (null != value) {
    const obj2 = { state: InviteStates.RESOLVING };
    const merged = Object.assign(value);
    obj3 = obj2;
  } else {
    obj3 = { state: InviteStates.RESOLVING, code: result.baseCode };
  }
  fn(obj3);
  map = new Map(map);
  const result1 = map.set(str, obj3);
  const guild = obj3.guild;
  let id;
  if (guild != null) {
    id = guild.id;
  }
  if (null != id) {
    obj4 = {};
    const merged1 = Object.assign(obj4);
    obj4[obj3.guild.id] = str;
  }
}
function handleInviteResolveFailure(cancelled) {
  if ("cancelled" in cancelled) {
    if (cancelled.cancelled) {
      const _Map = Map;
      const self = this;
      const self2 = this;
      map = new Map(map);
      let str = cancelled.code;
      const _delete = map.delete;
      if (str == null) {
        str = "";
      }
      _delete(str);
    }
  }
  const tmp = updateInvite(cancelled.code, (arg0) => {
    if ("banned" in cancelled) {
      if (cancelled.banned) {
        arg0.state = InviteStates.BANNED;
      }
    }
    if ("transient" in cancelled) {
      if (cancelled.transient) {
        let str = tmp.code;
        const add = set.add;
        if (str == null) {
          str = "";
        }
        add(str);
        arg0.state = InviteStates.ERROR;
      }
    }
    arg0.state = InviteStates.EXPIRED;
  });
}
const InviteStates = Constants.InviteStates;
new Map();
const set = new Set();
const map1 = new Map();
let obj4 = {};
let map = new Map();
new Map();
const Store = get_initializedDefault.Store;
class InviteStore extends Store {
  getInvite(arg0) {
    return map.get(arg0);
  }
  getInviteError(arg0) {
    return map1.get(arg0);
  }
  isTransientResolveFailure(code) {
    return set.has(code);
  }
  getInvites() {
    return map;
  }
  getInviteKeyForGuildId(id) {
    return obj4[id];
  }
  getFriendMemberIds(arg0) {
    return map.get(arg0);
  }
}
const prototype = InviteStore.prototype;
InviteStore.displayName = "InviteStore";
let obj = {
  INVITE_RESOLVE: function handleInviteResolve(code) {
    code = code.code;
    const obj = InviteCodeUtils;
    const result = obj.parseExtraDataFromInviteKey(code);
    map1.delete(code);
    set.delete(code);
    map = new Map(map);
    const obj2 = { code: result.baseCode, state: InviteStates.RESOLVING };
    const result1 = map.set(code, obj2);
  },
  INVITE_RESOLVE_SUCCESS: function handleInviteResolveSuccess(code) {
    const tmp = updateInvite(code.code, (arg0) => {
      arg0.state = InviteStates.RESOLVED;
      arg0.guild = code.invite.guild;
      arg0.channel = code.invite.channel;
      arg0.inviter = code.invite.inviter;
      let prop = code.invite.approximate_member_count;
      if (prop == null) {
        prop = null;
      }
      arg0.approximate_member_count = prop;
      let prop1 = tmp.invite.approximate_presence_count;
      if (prop1 == null) {
        prop1 = null;
      }
      arg0.approximate_presence_count = prop1;
      arg0.target_type = code.invite.target_type;
      arg0.target_user = code.invite.target_user;
      arg0.target_application = code.invite.target_application;
      arg0.expires_at = code.invite.expires_at;
      arg0.friends_count = code.invite.friends_count;
      arg0.is_contact = code.invite.is_contact;
      arg0.guild_scheduled_event = code.invite.guild_scheduled_event;
      arg0.type = code.invite.type;
      arg0.flags = code.invite.flags;
      arg0.is_nickname_changeable = code.invite.is_nickname_changeable;
      arg0.profile = code.invite.profile;
      arg0.roles = code.invite.roles;
      arg0.target_channel_id = code.invite.target_channel_id;
      arg0.target_message_id = code.invite.target_message_id;
      arg0.guild_experiments = code.invite.guild_experiments;
    });
  },
  INVITE_RESOLVE_FAILURE: handleInviteResolveFailure,
  INSTANT_INVITE_REVOKE_SUCCESS: handleInviteResolveFailure,
  FRIEND_INVITE_CREATE_SUCCESS: function handleFriendInviteCreate(invite) {
    updateInvite(invite.invite.code, (arg0) => {
      arg0.state = InviteStates.RESOLVED;
      arg0.inviter = invite.invite.inviter;
    });
  },
  FRIEND_INVITE_REVOKE_SUCCESS: function handleFriendInviteRevokeSuccess(invites) {
    invites = invites.invites;
    const item = invites.forEach((code) => {
      let constants;
      updateInvite(code.code, (arg0) => {
        arg0.state = constants.EXPIRED;
      });
    });
  },
  INSTANT_INVITE_CREATE_SUCCESS: function handleInstantInviteCreate(invite) {
    const tmp = updateInvite(invite.invite.code, (arg0) => {
      arg0.state = InviteStates.RESOLVED;
      arg0.guild = invite.invite.guild;
      arg0.channel = invite.invite.channel;
      arg0.inviter = invite.invite.inviter;
      let prop = invite.invite.approximate_member_count;
      if (prop == null) {
        prop = null;
      }
      arg0.approximate_member_count = prop;
      let prop1 = tmp.invite.approximate_presence_count;
      if (prop1 == null) {
        prop1 = null;
      }
      arg0.approximate_presence_count = prop1;
      arg0.target_type = invite.invite.target_type;
      arg0.target_user = invite.invite.target_user;
      arg0.target_application = invite.invite.target_application;
      arg0.guild_scheduled_event = invite.invite.guild_scheduled_event;
      arg0.type = invite.invite.type;
      arg0.is_nickname_changeable = invite.invite.is_nickname_changeable;
      arg0.profile = invite.invite.profile;
      arg0.roles = invite.invite.roles;
    });
  },
  DISPLAYED_INVITE_SHOW: function handleDisplayedInviteShow(code) {
    code = code.code;
    const value = map1.get(code);
    let transient;
    if (value != null) {
      transient = value.transient;
    }
    if (transient) {
      const value2 = obj.get(code);
      let transient1;
      if (value2 != null) {
        transient1 = value2.transient;
      }
      if (transient1) {
        map1.delete(code);
      }
    } else {
      return false;
    }
  },
  INVITE_ACCEPT: function handleAcceptInvite(code) {
    let constants;
    let str = code.code;
    if (str == null) {
      str = "";
    }
    const value = map1.get(str);
    let transient;
    const obj = map1;
    if (value != null) {
      transient = value.transient;
    }
    if (transient) {
      obj.delete(str);
    }
    updateInvite(code.code, (arg0) => {
      arg0.state = constants.ACCEPTING;
    });
  },
  INVITE_ACCEPT_SUCCESS: function handleAcceptInviteSuccess(code) {
    code = code.code;
    let obj = map1;
    const value = map1.get(code);
    let transient;
    if (value != null) {
      transient = value.transient;
    }
    if (transient) {
      obj.delete(code);
    }
    updateInvite(code.code, (channel) => {
      channel.state = InviteStates.ACCEPTED;
      channel.guild = code.invite.guild;
      channel.new_member = code.invite.new_member;
      const obj = {};
      const merged = Object.assign(channel.channel);
      const merged1 = Object.assign(code.invite.channel);
      channel.channel = obj;
    });
  },
  INVITE_ACCEPT_FAILURE: function handleAcceptInviteFailure(cancelled) {
    let tmp = true === cancelled.cancelled;
    if (!tmp) {
      const error = cancelled.error;
      let transient;
      if (error != null) {
        transient = error.transient;
      }
      tmp = true === transient;
    }
    let closure_0 = tmp;
    let tmp4 = !tmp;
    if (tmp) {
      const value = map.get(cancelled.code);
      let state;
      if (value != null) {
        state = value.state;
      }
      tmp4 = state === InviteStates.ACCEPTING;
    }
    if (tmp4) {
      if (cancelled.cancelled) {
        map1.delete(cancelled.code);
      } else {
        const result = obj.set(cancelled.code, cancelled.error);
      }
      updateInvite(cancelled.code, (arg0) => {
        arg0.state = closure_0 ? InviteStates.RESOLVED : InviteStates.ERROR;
      });
    }
    return tmp4;
  },
  INVITE_APP_OPENING: function handleInviteAppOpening(code) {
    let constants;
    updateInvite(code.code, (arg0) => {
      arg0.state = constants.APP_OPENING;
    });
  },
  INVITE_APP_OPENED: function handleInviteAppOpened(code) {
    let constants;
    updateInvite(code.code, (arg0) => {
      arg0.state = constants.APP_OPENED;
    });
  },
  INVITE_APP_NOT_OPENED: function handleInviteAppNotOpened(code) {
    let constants;
    updateInvite(code.code, (arg0) => {
      arg0.state = constants.APP_NOT_OPENED;
    });
  },
  INVITE_FRIEND_MEMBERS_FETCH_SUCCESS: function handleInviteFriendMembersFetchSuccess(code) {
    map = new Map(map);
    const result = map.set(code.code, code.friendMemberIds);
  },
  INVITE_FRIEND_MEMBERS_FETCH_FAILURE: function handleInviteFriendMembersFetchFailure(code) {
    if (map.has(code.code)) {
      const _Map = Map;
      const self = this;
      const self2 = this;
      map = new Map(map);
      map.delete(code.code);
    } else {
      return false;
    }
  }
};
const inviteStore = new InviteStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("stores/InviteStore.tsx");

export default inviteStore;
