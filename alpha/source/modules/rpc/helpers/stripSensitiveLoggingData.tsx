// Module ID: 14622
// Function ID: 14623
// Name: stripSensitiveLoggingData
// Dependencies: [1071, 2]
// Exports: default

// Module 14622 (stripSensitiveLoggingData)
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let RPCEvents;
let _window;
({ RPCCommands: _window, RPCEvents } = Constants);
let c1 = "<removed>";
const items = [, , , ];
({ LOCAL_CLIPS_SESSION_UPDATE: arr[0], LOCAL_CLIPS_GAME_EVENT: arr[1], LOCAL_CLIPS_AUDIO_EVENT: arr[2], LOCAL_CLIPS_LIBRARY_UPDATE: arr[3] } = RPCEvents);
const set = new Set(items);
const result = size.fileFinishedImporting("modules/rpc/helpers/stripSensitiveLoggingData.tsx");

export default function stripSensitiveLoggingData(arg0) {
  let obj10;
  let obj3;
  let obj6;
  const obj = {};
  const merged = Object.assign(arg0);
  const args = obj.args;
  let tmp2 = typeof args === "object";
  if (typeof args === "object") {
    tmp2 = typeof obj.cmd === "string";
  }
  let tmp3 = obj;
  if (tmp2) {
    const cmd = obj.cmd;
    if (_window.AUTHENTICATE !== cmd) {
      let obj4;
      if (_window.GET_PROVIDER_ACCESS_TOKEN !== cmd) {
        if (_window.SAVE_LOCAL_CLIP_EXPORT === cmd) {
          const obj2 = { args: obj3 };
          const merged1 = Object.assign(obj);
          obj3 = { edit: removed };
          const merged2 = Object.assign(obj.args);
          obj4 = obj2;
        } else {
          obj4 = {};
          const merged3 = Object.assign(obj);
        }
      }
      tmp3 = obj4;
    }
    const obj5 = { args: obj6 };
    const merged4 = Object.assign(obj);
    obj6 = { access_token: removed };
    const merged5 = Object.assign(obj.args);
    obj4 = obj5;
  }
  const data = tmp3.data;
  let tmp20 = typeof data === "object";
  if (typeof data === "object") {
    tmp20 = typeof tmp3.cmd === "string";
  }
  let tmp21 = tmp3;
  if (tmp20) {
    let obj8;
    if (tmp3.cmd === _window.DISPATCH) {
      if (null != tmp3.evt) {
        if (set.has(tmp3.evt)) {
          const obj7 = { data: removed };
          const merged6 = Object.assign(tmp3);
          obj8 = obj7;
        }
        tmp21 = obj8;
      }
    }
    const cmd2 = tmp3.cmd;
    if (_window.GET_LOCAL_CLIPS !== cmd2) {
      if (_window.READ_LOCAL_CLIP_VIDEO !== cmd2) {
        if (_window.AUTHENTICATE !== cmd2) {
          if (_window.GET_PROVIDER_ACCESS_TOKEN !== cmd2) {
            obj8 = {};
            const merged7 = Object.assign(tmp3);
          }
        }
        const obj9 = { data: obj10 };
        const merged8 = Object.assign(tmp3);
        obj10 = { access_token: removed };
        const merged9 = Object.assign(tmp3.data);
        obj8 = obj9;
      }
    }
    const obj11 = { data: removed };
    const merged10 = Object.assign(tmp3);
    obj8 = obj11;
  }
  return tmp21;
};
