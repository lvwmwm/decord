// Module ID: 15628
// Function ID: 15629
// Name: VoiceChannelBlockedUserStore
// Dependencies: [5146, 5409, 15629, 504, 572, 2]

// Module 15628 (VoiceChannelBlockedUserStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import handleBlockedOrIgnoredUserVoiceChannelJoinDefault from "handleBlockedOrIgnoredUserVoiceChannelJoin" /* 15629 */;
import RelationshipStore from "RelationshipStore" /* 5146 */;
import VoiceStateStore from "VoiceStateStore" /* 5409 */;
import size from "module_2" /* 2 */;

let closure_4, closure_5;

function init() {
  closure_4 = {};
  closure_5 = {};
}
function handleRelationshipChange(relationship) {
  relationship = relationship.relationship;
  const voiceStateForUser = VoiceStateStore.getVoiceStateForUser(relationship.id);
  const tmp2 = null != voiceStateForUser && null != voiceStateForUser.channelId && processUserInChannel(voiceStateForUser.channelId, relationship.id);
  return tmp2;
}
function processUserInChannel(channelId, userId) {
  let flag;
  let flag2;
  set = new Set(closure_4[channelId]);
  const isBlockedResult = RelationshipStore.isBlocked(userId);
  const obj2 = RelationshipStore;
  if (isBlockedResult) {
    if (!set.has(userId)) {
      set.add(userId);
      flag = true;
      flag2 = true;
    }
    if (0 === set.size) {
      let flag3;
      let flag4;
      if (flag2) {
        delete closure_4[channelId];
      }
      const _Set = Set;
      const self = this;
      const self2 = this;
      const set1 = new Set(closure_5[channelId]);
      const isIgnoredResult = obj2.isIgnored(userId);
      if (isIgnoredResult) {
        if (!set1.has(userId)) {
          set1.add(userId);
          flag3 = true;
          flag4 = true;
        }
        if (0 === set1.size) {
          if (flag3) {
            delete closure_5[channelId];
          }
          if (flag4) {
            handleBlockedOrIgnoredUserVoiceChannelJoinDefault(channelId, userId);
          }
          if (!flag2) {
            flag2 = flag3;
          }
          return flag2;
        }
        if (flag3) {
          closure_5[channelId] = set1;
        }
      }
      flag3 = false;
      flag4 = flag;
      if (!isIgnoredResult) {
        flag3 = set1.delete(userId);
        flag4 = flag;
      }
    }
    if (flag2) {
      closure_4[channelId] = set;
    }
  }
  flag = false;
  flag2 = false;
  if (!isBlockedResult) {
    flag2 = set.delete(userId);
    flag = false;
  }
}
const React3 = {};
const hasOwnProperty = {};
let set = new Set();
const Store = get_initializedDefault.Store;
class VoiceChannelBlockedUserStore extends Store {
  initialize() {
    this.waitFor(RelationshipStore, VoiceStateStore);
  }
  getBlockedUsersForVoiceChannel(channelId) {
    let tmp = closure_4[channelId];
    if (tmp == null) {
      tmp = set;
    }
    return tmp;
  }
  getIgnoredUsersForVoiceChannel(channelId) {
    let tmp = closure_5[channelId];
    if (tmp == null) {
      tmp = set;
    }
    return tmp;
  }
}
const prototype = VoiceChannelBlockedUserStore.prototype;
const obj = {
  CONNECTION_OPEN: init,
  LOGOUT: init,
  OVERLAY_INITIALIZE: function handleOverlayInitialize() {
    init();
    let flag = false;
    const values = Object.values(VoiceStateStore.getAllVoiceStates());
    const tmp3 = values[Symbol.iterator]();
    while (tmp3 !== undefined) {
      let _Object = Object;
      let values2 = Object.values(tmp4);
      for (const item10026 of values2) {
        let tmp8 = item10026;
        if (null != item10026.channelId) {
          let tmp11 = processUserInChannel(tmp8.channelId, tmp8.userId) || flag;
          flag = tmp11;
        }
        continue;
      }
      continue;
    }
    return flag;
  },
  VOICE_STATE_UPDATES: function handleVoiceStateUpdates(voiceStates) {
    voiceStates = voiceStates.voiceStates;
    let closure_0 = false;
    const item = voiceStates.forEach((oldChannelId) => {
      if (null != oldChannelId.oldChannelId) {
        if (null != closure_4[oldChannelId.oldChannelId]) {
          if (closure_4[oldChannelId.oldChannelId] != null) {
            closure_4[oldChannelId.oldChannelId].delete(oldChannelId.userId);
          }
          closure_0 = true;
        }
        if (null != closure_5[oldChannelId.oldChannelId]) {
          if (closure_5[oldChannelId.oldChannelId] != null) {
            closure_5[oldChannelId.oldChannelId].delete(oldChannelId.userId);
          }
          closure_0 = true;
        }
      }
      if (null != oldChannelId.channelId) {
        const tmp8 = processUserInChannel(oldChannelId.channelId, oldChannelId.userId) || closure_0;
        closure_0 = tmp8;
      }
    });
    return closure_0;
  },
  RELATIONSHIP_ADD: handleRelationshipChange,
  RELATIONSHIP_REMOVE: handleRelationshipChange,
  RELATIONSHIP_UPDATE: handleRelationshipChange
};
const voiceChannelBlockedUserStore = new VoiceChannelBlockedUserStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/shared_space_warnings/VoiceChannelBlockedUserStore.tsx");

export default voiceChannelBlockedUserStore;
