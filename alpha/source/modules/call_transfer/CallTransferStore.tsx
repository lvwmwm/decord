// Module ID: 15619
// Function ID: 15620
// Name: CallTransferStore
// Dependencies: [15620, 12, 504, 572, 2]

// Module 15619 (CallTransferStore)
import _mod12 from "module_12" /* 12 */;
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import CallTransferTypes from "CallTransferTypes" /* 15620 */;
import size from "module_2" /* 2 */;

function reset() {
  set.clear();
}
let obj2 = {};
const set = new Set();
const Store = get_initializedDefault.Store;
class CallTransferStore extends Store {
  getDeviceInfo(arg0) {
    return obj2[arg0];
  }
  supportsRemoteControls(sessionId) {
    return set.has(sessionId);
  }
}
const prototype = CallTransferStore.prototype;
CallTransferStore.displayName = "CallTransferStore";
let obj = {
  CONNECTION_OPEN: reset,
  LOGOUT: reset,
  REMOTE_COMMAND_RECEIVED: function handleRemoteCommandReceived(payload) {
    let form_factor;
    let platform;
    let trimmed;
    payload = payload.payload;
    const from_session_id = payload.from_session_id;
    if (payload.type !== CallTransferTypes.CallTransferCommandTypes.DEVICE_INFO_STATE) {
      return false;
    } else {
      ({ platform, form_factor } = payload);
      const TRANSFER_DEVICE_PLATFORMS = tmp(15620).TRANSFER_DEVICE_PLATFORMS;
      let tmp3 = null;
      if (TRANSFER_DEVICE_PLATFORMS.includes(platform)) {
        const TRANSFER_DEVICE_FORM_FACTORS = tmp(15620).TRANSFER_DEVICE_FORM_FACTORS;
        tmp3 = null;
        if (TRANSFER_DEVICE_FORM_FACTORS.includes(form_factor)) {
          const obj = { platform, formFactor: form_factor, name: trimmed };
          trimmed = null;
          if (typeof payload.name === "string") {
            trimmed = null;
            if ("" !== payload.name.trim()) {
              trimmed = str.trim();
            }
          }
          tmp3 = obj;
        }
      }
      if (null == tmp3) {
        return false;
      } else {
        const tmpResult = _mod12;
        const isEqualResult = tmpResult.isEqual(obj2[from_session_id], tmp3);
        if (isEqualResult) {
          if (set.has(from_session_id) === (true === payload.remote_controls)) {
            return false;
          }
        }
        if (!isEqualResult) {
          obj2 = {};
          const merged = Object.assign(obj2);
          obj2[from_session_id] = tmp3;
        }
        if (true === payload.remote_controls) {
          set.add(from_session_id);
        } else {
          set.delete(from_session_id);
        }
      }
    }
  }
};
const callTransferStore = new CallTransferStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferStore.tsx");

export default callTransferStore;
