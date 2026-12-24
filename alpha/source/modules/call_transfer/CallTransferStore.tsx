// Module ID: 12144
// Function ID: 12145
// Name: CallTransferStore
// Dependencies: [12145, 12, 504, 572, 2]

// Module 12144 (CallTransferStore)
import _mod12 from "module_12" /* 12 */;
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import CallTransferTypes from "CallTransferTypes" /* 12145 */;
import size from "module_2" /* 2 */;

function reset() {

}
let obj3 = {};
const Store = get_initializedDefault.Store;
class CallTransferStore extends Store {
  getDeviceInfo(arg0) {
    let info;
    if (obj3[arg0] != null) {
      info = tmp.info;
    }
    return info;
  }
  supportsRemoteControls(sessionId) {
    let flag;
    if (obj3[sessionId] != null) {
      flag = tmp.remoteControls;
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  }
  isMicUnavailable(sessionId) {
    let flag;
    if (obj3[sessionId] != null) {
      flag = tmp.micUnavailable;
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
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
      const TRANSFER_DEVICE_PLATFORMS = tmp(12145).TRANSFER_DEVICE_PLATFORMS;
      let tmp3 = null;
      if (TRANSFER_DEVICE_PLATFORMS.includes(platform)) {
        const TRANSFER_DEVICE_FORM_FACTORS = tmp(12145).TRANSFER_DEVICE_FORM_FACTORS;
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
        const obj2 = { info: tmp3, remoteControls: true === payload.remote_controls, micUnavailable: true === payload.mic_unavailable };
        const tmpResult = _mod12;
        if (tmpResult.isEqual(obj3[from_session_id], obj2)) {
          return false;
        } else {
          obj3 = {};
          const merged = Object.assign(obj3);
          obj3[from_session_id] = obj2;
        }
      }
    }
  }
};
const callTransferStore = new CallTransferStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferStore.tsx");

export default callTransferStore;
