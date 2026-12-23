// Module ID: 20761
// Function ID: 20762
// Name: InteractionTimeoutManager
// Dependencies: [32, 8606, 1088, 7783, 6340, 8864, 2]

// Module 20761 (InteractionTimeoutManager)
import DurationsDefault from "Durations" /* 1088 */;
import InteractionTypes from "InteractionTypes" /* 6340 */;
import InteractionActionCreators from "InteractionActionCreators" /* 8864 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import InteractionStore from "InteractionStore" /* 8606 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7783 */;
import size from "module_2" /* 2 */;

let closure_4 = 10 * DurationsDefault.Millis.SECOND;
class InteractionTimeoutManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.pendingInteractions = new Map();
    applyArgumentsResult.actions = {
      INTERACTION_QUEUE(arg0) {
        return require.handleInteractionQueue(arg0);
      },
      LOGOUT() {
        return require.clearTimeouts();
      },
      APP_STATE_UPDATE(state) {
        if ("active" === state.state) {
          require.refreshTimeouts();
        }
      },
      CONNECTION_RESUMED() {
        return require.refreshTimeouts();
      },
      POST_CONNECTION_OPEN() {
        return require.refreshTimeouts();
      }
    };
    const items = [
      InteractionStore,
      () => {
        let tmp5;
        let tmp7;
        const tmp = require.pendingInteractions[Symbol.iterator]();
        while (tmp !== undefined) {
          let tmp4 = _slicedToArray(tmp2, 2);
          [tmp5, tmp7] = tmp4;
          let tmp6 = tmp5;
          let tmp8 = tmp7;
          if (InteractionStore.getPendingMessageComponentInteraction(tmp5) !== tmp7.interaction) {
            let _clearTimeout = clearTimeout;
            let clearTimeoutResult = clearTimeout(tmp8.timer);
            let pendingInteractions = require.pendingInteractions;
            let deleteResult = pendingInteractions.delete(tmp6);
          }
          continue;
        }
      }
    ];
    const items1 = [items];
    new Map();
    applyArgumentsResult.stores = new Map(items1);
    new Map(items1);
    return applyArgumentsResult;
  }
  handleInteractionQueue(nonce) {
    const self = this;
    nonce = nonce.nonce;
    let obj;
    if (nonce.data.interactionType === InteractionTypes.InteractionTypes.MESSAGE_COMPONENT) {
      const pendingMessageComponentInteraction = InteractionStore.getPendingMessageComponentInteraction(nonce);
      if (null != pendingMessageComponentInteraction) {
        const pendingInteractions2 = self.pendingInteractions;
        const value = pendingInteractions2.get(nonce);
        let timer;
        const _clearTimeout = clearTimeout;
        if (value != null) {
          timer = value.timer;
        }
        _clearTimeout(timer);
        obj = { interaction: pendingMessageComponentInteraction, deadline: Date.now() + closure_4, timer: setTimeout(() => self.expireInteraction(nonce, obj), closure_4) };
        const _Date = Date;
        const _setTimeout = setTimeout;
        const pendingInteractions = self.pendingInteractions;
        const result = pendingInteractions.set(nonce, obj);
      }
    }
  }
  expireInteraction(nonce, interaction) {
    const pendingInteractions = this.pendingInteractions;
    if (pendingInteractions.get(nonce) === interaction) {
      const pendingInteractions2 = this.pendingInteractions;
      pendingInteractions2.delete(nonce);
      if (InteractionStore.getPendingMessageComponentInteraction(nonce) === interaction.interaction) {
        const obj = InteractionActionCreators;
        obj.setFailed(nonce);
      }
    }
  }
  refreshTimeouts() {
    const self = this;
    function _loop(arg0, timer) {
      let closure_0 = arg0;
      let closure_1 = timer;
      clearTimeout(timer.timer);
      timer.timer = setTimeout(() => self.expireInteraction(closure_0, timer), Math.max(0, timer.deadline - Date.now()));
    }
    const tmp = this.pendingInteractions[Symbol.iterator]();
    while (tmp !== undefined) {
      let tmp4 = _slicedToArray(tmp2, 2);
      let _loopResult = _loop(tmp4[0], tmp4[1]);
      continue;
    }
  }
  clearTimeouts() {
    const pendingInteractions = this.pendingInteractions;
    const values = pendingInteractions.values();
    const tmp2 = values[Symbol.iterator]();
    while (tmp2 !== undefined) {
      let _clearTimeout = clearTimeout;
      let clearTimeoutResult = clearTimeout(tmp3.timer);
      continue;
    }
    const pendingInteractions2 = this.pendingInteractions;
    pendingInteractions2.clear();
  }
  _terminate() {
    this.clearTimeouts();
  }
}
const prototype = InteractionTimeoutManager.prototype;
const interactionTimeoutManager = new InteractionTimeoutManager();
let result = size.fileFinishedImporting("modules/interactions/InteractionTimeoutManager.tsx");

export default interactionTimeoutManager;
