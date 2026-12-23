// Module ID: 8608
// Function ID: 8609
// Name: InteractionStore
// Dependencies: [32, 502, 5250, 1088, 6343, 6342, 6228, 504, 572, 2]

// Module 8608 (InteractionStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import DurationsDefault from "Durations" /* 1088 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6228 */;
import InteractionTypes from "InteractionTypes" /* 6342 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import size from "module_2" /* 2 */;

let closure_10, closure_8, closure_9;

let tmp4;
const interactions_InteractionTypes = tmp4(6343);
function markInteractionByNonceCompleted(nonce) {
  if (null == nonce) {
    return false;
  } else if (null == closure_8[nonce]) {
    return false;
  } else {
    let tmp2 = tmp14.data.interactionType === InteractionTypes.InteractionTypes.MESSAGE_COMPONENT;
    const tmp17 = require;
    if (tmp2) {
      tmp2 = tmp14.state === tmp17(6343).InteractionState.FAILED;
    }
    if (tmp2) {
      return false;
    }
    const onSuccess = tmp14.onSuccess;
    if (onSuccess != null) {
      onSuccess();
    }
    if (null == closure_12[nonce]) {
      const tmp6 = closure_8[nonce];
      delete closure_8[nonce];
      const tmp9 = null != tmp8 && closure_9[tmp8] === nonce;
      if (tmp9) {
        delete closure_9[closure_10[nonce]];
      }
      delete closure_10[nonce];
      const _Date = Date;
      closure_12[nonce] = { insertedAt: Date.now(), nonce, messageId: closure_10[nonce], interaction: tmp6 };
      obj = { insertedAt: Date.now(), nonce, messageId: closure_10[nonce], interaction: tmp6 };
    } else {
      delete closure_12[nonce];
    }
  }
}
function deleteNonce(nonce) {
  if (null == closure_12[nonce]) {
    const tmp3 = closure_8[nonce];
    delete closure_8[nonce];
    const tmp6 = null != tmp5 && closure_9[tmp5] === nonce;
    if (tmp6) {
      delete closure_9[closure_10[nonce]];
    }
    delete closure_10[nonce];
    const _Date = Date;
    closure_12[nonce] = { insertedAt: Date.now(), nonce, messageId: closure_10[nonce], interaction: tmp3 };
    obj = { insertedAt: Date.now(), nonce, messageId: closure_10[nonce], interaction: tmp3 };
  } else {
    delete closure_12[nonce];
  }
}
const result = 5 * DurationsDefault.Millis.MINUTE;
const metroRequire = result;
const result1 = 10 * DurationsDefault.Millis.SECOND;
const metroImportAll = {};
const React4 = {};
const authStore = {};
let obj;
let closure_12 = {};
const Store = get_initializedDefault.Store;
class InteractionStore extends Store {
  initialize() {
    this.waitFor(AuthenticationStore, ChannelStore);
  }
  getInteraction(message) {
    let tmp2 = null;
    if (null != closure_9[message.id]) {
      tmp2 = closure_8[tmp];
    }
    return tmp2;
  }
  getMessageInteractionStates() {
    obj = {};
    const entries = Object.entries(closure_8);
    const tmp2 = entries[Symbol.iterator]();
    while (tmp2 !== undefined) {
      let tmp5 = _slicedToArray(tmp3, 2);
      let tmp6 = tmp5[1];
      let tmp8 = closure_10[tmp5[0]];
      if (null != tmp8) {
        obj[tmp9] = tmp6.state;
      }
      continue;
    }
    return obj;
  }
  getPendingMessageComponentInteraction(nonce) {
    let interactionType;
    if (closure_8[nonce] != null) {
      interactionType = tmp.data.interactionType;
    }
    if (interactionType === InteractionTypes.InteractionTypes.MESSAGE_COMPONENT) {
      if (closure_8[nonce].state !== interactions_InteractionTypes.InteractionState.FAILED) {
        if (null != closure_10[nonce]) {
          if (closure_9[closure_10[nonce]] === nonce) {
            return closure_8[nonce];
          }
        }
      }
    }
  }
  canQueueInteraction(c1, arg1) {
    let tmp2 = null != tmp && null != closure_8[tmp] && closure_8[tmp].state !== interactions_InteractionTypes.InteractionState.FAILED;
    if (!tmp2) {
      tmp2 = null != closure_8[arg1] && closure_8[arg1].state !== interactions_InteractionTypes.InteractionState.FAILED;
      const tmp9 = null != closure_8[arg1] && closure_8[arg1].state !== interactions_InteractionTypes.InteractionState.FAILED;
    }
    return !tmp2;
  }
  getIFrameModal() {
    return obj;
  }
}
const prototype = InteractionStore.prototype;
InteractionStore.displayName = "InteractionStore";
obj = {
  LOGOUT: function handleInit() {
    closure_8 = {};
    closure_9 = {};
    closure_10 = {};
    closure_12 = {};
    const timerId = setInterval(() => {
      const timestamp = Date.now();
      const entries = Object.entries(closure_1_12);
      const tmp3 = entries[Symbol.iterator]();
      while (tmp3 !== undefined) {
        let tmp6 = _slicedToArray(tmp4, 2);
        if (timestamp - tmp6[1].insertedAt > result1) {
          delete closure_1_12[tmp7];
        }
        continue;
      }
    }, metroRequire);
  },
  INTERACTION_QUEUE: function handleInteractionQueue(arg0) {
    let data;
    let messageId;
    let nonce;
    let onCancel;
    let onCreate;
    let onFailure;
    let onSuccess;
    ({ nonce, messageId } = arg0);
    ({ data, onCreate, onCancel, onSuccess, onFailure } = arg0);
    if (null != messageId) {
      closure_9[messageId] = nonce;
      closure_10[nonce] = messageId;
    }
    closure_8[nonce] = { state: interactions_InteractionTypes.InteractionState.QUEUED, data, onCreate, onCancel, onSuccess, onFailure };
    ({ state: interactions_InteractionTypes.InteractionState.QUEUED, data, onCreate, onCancel, onSuccess, onFailure });
  },
  INTERACTION_CREATE: function handleInteractionCreate(nonce) {
    nonce = nonce.nonce;
    if (null == nonce) {
      return false;
    } else {
      if (null != closure_8[nonce]) {
        const tmp4 = require;
        if (closure_8[nonce].state === interactions_InteractionTypes.InteractionState.QUEUED) {
          closure_8[nonce].state = tmp4(6343).InteractionState.CREATED;
          const onCreate = tmp3.onCreate;
          if (onCreate != null) {
            onCreate(tmp);
          }
        }
      }
      return false;
    }
  },
  INTERACTION_SUCCESS: function handleInteractionSuccess(nonce) {
    markInteractionByNonceCompleted(nonce.nonce);
  },
  INTERACTION_FAILURE: function handleInteractionFailure(arg0) {
    let errorCode;
    let errorMessage;
    let nonce;
    let reasonCode;
    let status;
    ({ nonce, errorCode, errorMessage, status, reasonCode } = arg0);
    if (null == nonce) {
      return false;
    } else {
      if (null != closure_8[nonce]) {
        const tmp = tmp22.data.interactionType === InteractionTypes.InteractionTypes.MESSAGE_COMPONENT && tmp22.state === tmp23(6343).InteractionState.FAILED;
        if (!tmp) {
          const onFailure = tmp22.onFailure;
          if (onFailure != null) {
            onFailure(errorCode, errorMessage, status, reasonCode);
          }
          if (closure_8[nonce].data.interactionType === InteractionTypes.InteractionTypes.APPLICATION_COMMAND) {
            if (null == closure_12[nonce]) {
              const tmp14 = closure_8[nonce];
              delete closure_8[nonce];
              const tmp17 = null != tmp16 && closure_9[tmp16] === nonce;
              if (tmp17) {
                delete closure_9[closure_10[nonce]];
              }
              delete closure_10[nonce];
              const _Date = Date;
              closure_12[nonce] = { insertedAt: Date.now(), nonce, messageId: closure_10[nonce], interaction: tmp14 };
              const obj2 = { insertedAt: Date.now(), nonce, messageId: closure_10[nonce], interaction: tmp14 };
            } else {
              delete closure_12[nonce];
            }
          } else {
            obj = { state: interactions_InteractionTypes.InteractionState.FAILED, errorCode, errorMessage, reasonCode };
            const merged = Object.assign(tmp22);
            closure_8[nonce] = obj;
          }
        }
      }
      return false;
    }
  },
  MESSAGE_CREATE: function handleMessageCreate(message) {
    return markInteractionByNonceCompleted(message.message.nonce);
  },
  CHANNEL_SELECT: function handleChannelSelect(channelId) {
    if (null == ChannelStore.getChannel(channelId.channelId)) {
      return false;
    } else {
      const _Object = Object;
      const entries = Object.entries(closure_8);
      const tmp16 = entries[Symbol.iterator]();
      while (tmp16 !== undefined) {
        let tmp5 = _slicedToArray(tmp2, 2);
        let first = tmp5[0];
        if (tmp5[1].state === interactions_InteractionTypes.InteractionState.FAILED) {
          let tmp11 = deleteNonce(first);
        }
        continue;
      }
    }
  },
  INTERACTION_IFRAME_MODAL_CREATE: function handleIFrameModalCreate(application) {
    markInteractionByNonceCompleted(application.nonce);
  },
  INTERACTION_IFRAME_MODAL_CLOSE: function handleIFrameModalClose() {

  },
  INTERACTION_IFRAME_MODAL_KEY_CREATE: function handleIFrameModalKeyCreate(arg0) {
    if (null != obj) {
      if (obj.interactionId === tmp) {
        obj = { modalKey: tmp2 };
        const merged = Object.assign(obj);
      }
    }
    return false;
  },
  INTERACTION_MODAL_CREATE: function handleInteractionModalCreate(nonce) {
    markInteractionByNonceCompleted(nonce.nonce);
  },
  EMBEDDED_ACTIVITY_UPDATE_V2: function handleEmbeddedActivityUpdateV2(instance) {
    let interaction;
    let messageId;
    const participants = instance.instance.participants;
    const sessionId = AuthenticationStore.getSessionId();
    const id = AuthenticationStore.getId();
    const found = participants.find((user_id) => user_id.user_id === closure_1 && user_id.session_id === closure_0);
    if (null != found) {
      if (null != found.nonce) {
        if (null == closure_12[found.nonce]) {
          messageId = closure_10[found.nonce];
          interaction = closure_8[found.nonce];
        } else {
          ({ messageId, interaction } = closure_12[found.nonce]);
        }
        const tmp4 = null != interaction && null != messageId;
        if (tmp4) {
          const nonce = found.nonce;
          if (null == closure_12[nonce]) {
            const tmp7 = closure_8[nonce];
            delete closure_8[nonce];
            const tmp10 = null != tmp9 && closure_9[tmp9] === nonce;
            if (tmp10) {
              delete closure_9[closure_10[nonce]];
            }
            delete closure_10[nonce];
            const _Date = Date;
            closure_12[nonce] = { insertedAt: Date.now(), nonce, messageId: closure_10[nonce], interaction: tmp7 };
            obj = { insertedAt: Date.now(), nonce, messageId: closure_10[nonce], interaction: tmp7 };
          } else {
            delete closure_12[nonce];
          }
          const tmp14 = null != messageId && "channelId" in interaction.data;
          if (tmp14) {
            const obj2 = MessageActionCreatorsDefault;
            obj2.deleteMessage(interaction.data.channelId, messageId, true);
          }
        }
      }
    }
  }
};
const interactionStore = new InteractionStore(DispatcherDefault, obj);
const result2 = size.fileFinishedImporting("modules/interactions/InteractionStore.tsx");

export default interactionStore;
export const STALE_INTERACTION_INTERVAL = result;
export const STALE_INTERACTION_DURATION = result1;
