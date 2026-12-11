// Module ID: 12430
// Function ID: 12431
// Name: InteractionModalStore
// Dependencies: [6177, 38, 8682, 1088, 6063, 504, 572, 2]

// Module 12430 (InteractionModalStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6063 */;
import InteractionActionCreators from "InteractionActionCreators" /* 8682 */;
import size from "module_2" /* 2 */;

let ERRORED, c3, c5, c6, c7;

const InteractionModalState = { IN_FLIGHT: 0, [0]: "IN_FLIGHT", ERRORED: 1, [1]: "ERRORED", SUCCEEDED: 2, [2]: "SUCCEEDED" };
const Store = get_initializedDefault.Store;
class InteractionModalStore extends Store {
  getModalState(arg0) {
    let tmp = null;
    if (arg0 === c3) {
      tmp = ERRORED;
    }
    return tmp;
  }
}
const prototype = InteractionModalStore.prototype;
InteractionModalStore.displayName = "InteractionModalStore";
const obj2 = {
  LOGOUT: function handleInit() {
    c3 = null;
    ERRORED = null;
    c5 = null;
    c6 = null;
    c7 = null;
    return true;
  },
  INTERACTION_MODAL_CREATE: function handleInteractionModalCreate(nonce) {
    if (nonce.nonce === c7) {
      const obj = MessageActionCreatorsDefault;
      obj.deleteMessage(c6, c5, true);
      c5 = null;
      c6 = null;
      c7 = null;
    }
    return false;
  },
  INTERACTION_IFRAME_MODAL_CREATE: function handleInteractionIframeModalCreate(nonce) {
    if (nonce.nonce === c7) {
      const obj = MessageActionCreatorsDefault;
      obj.deleteMessage(c6, c5, true);
      c5 = null;
      c6 = null;
      c7 = null;
    }
    return false;
  },
  INTERACTION_QUEUE: function handleInteractionQueue(nonce) {
    let IN_FLIGHT;
    let constants;
    let data;
    let obj;
    let preflight;
    const f131744 = () => {
      let tmp2 = nonce === closure_1_0;
      const tmp = closure_1_0;
      if (tmp2) {
        tmp2 = IN_FLIGHT === constants.IN_FLIGHT;
      }
      if (tmp2) {
        const obj = nonce(dependencyMap[2]);
        obj.setFailed(tmp);
      }
    };
    nonce = nonce.nonce;
    ({ data, preflight } = nonce);
    let startTimeout;
    const interactionType = data.interactionType;
    let tmp2 = dependencyMap;
    const messageId = nonce.messageId;
    let tmp = nonce;
    if (nonce(6177).InteractionTypes.APPLICATION_COMMAND === interactionType) {
      const channelId = data.channelId;
      return false;
    } else if (tmp(6177).InteractionTypes.MODAL_SUBMIT === interactionType) {
      let tmp7 = null == nonce;
      const tmp4 = startTimeout(38);
      if (!tmp7) {
        tmp7 = IN_FLIGHT === obj.ERRORED;
      }
      if (!tmp7) {
        tmp7 = IN_FLIGHT === obj.SUCCEEDED;
      }
      tmp4(tmp7, "cannot submit multiple modals at once");
      IN_FLIGHT = obj.IN_FLIGHT;
      startTimeout = function startTimeout(dependencyMap) {

      };
      if (null != preflight) {
        const _setTimeout2 = setTimeout;
        let timerId = setTimeout(f131744, 2 * tmp3(1088).Millis.MINUTE);
        const nextPromise = preflight.then(() => {
          let tmp;
          if (typeof startTimeout === "function") {
            let tmp2 = globalThis;
            const _setTimeout = setTimeout;
            const timerId = setTimeout(f131744, tmp);
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        });
        nextPromise.catch(() => {
          const obj = InteractionActionCreators;
          return obj.setFailed(nonce);
        });
      } else {
        let _setTimeout = setTimeout;
        const timerId1 = setTimeout(f131744, 10 * tmp3(1088).Millis.SECOND);
      }
      return true;
    } else {
      return false;
    }
  },
  INTERACTION_SUCCESS: function handleInteractionSuccess(nonce) {
    nonce = nonce.nonce;
    let flag = null != nonce && nonce === c3;
    if (flag) {
      ERRORED = obj.SUCCEEDED;
      flag = true;
    }
    return flag;
  },
  INTERACTION_FAILURE: function handleInteractionFailure(nonce) {
    nonce = nonce.nonce;
    let flag = null != nonce && nonce === c3;
    if (flag) {
      ERRORED = obj.ERRORED;
      flag = true;
    }
    return flag;
  }
};
const interactionModalStore = new InteractionModalStore(DispatcherDefault, obj2);
const result = size.fileFinishedImporting("modules/interaction_components/InteractionModalStore.tsx");

export default interactionModalStore;
export { InteractionModalState };
