// Module ID: 14350
// Function ID: 14351
// Name: stripSensitiveLoggingData
// Dependencies: [1071, 2]
// Exports: default

// Module 14350 (stripSensitiveLoggingData)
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
  let obj4;
  let obj8;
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
      let obj2;
      if (_window.GET_PROVIDER_ACCESS_TOKEN !== cmd) {
        obj2 = {};
        const merged1 = Object.assign(obj);
      }
      tmp3 = obj2;
    }
    const obj3 = { args: obj4 };
    const merged2 = Object.assign(obj);
    obj4 = { access_token: removed };
    const merged3 = Object.assign(obj.args);
    obj2 = obj3;
  }
  const data = tmp3.data;
  let tmp13 = typeof data === "object";
  if (typeof data === "object") {
    tmp13 = typeof tmp3.cmd === "string";
  }
  let tmp14 = tmp3;
  if (tmp13) {
    let obj6;
    if (tmp3.cmd === _window.DISPATCH) {
      if (null != tmp3.evt) {
        if (set.has(tmp3.evt)) {
          const obj5 = { data: removed };
          const merged4 = Object.assign(tmp3);
          obj6 = obj5;
        }
        tmp14 = obj6;
      }
    }
    const cmd2 = tmp3.cmd;
    if (_window.GET_LOCAL_CLIPS !== cmd2) {
      if (_window.READ_LOCAL_CLIP_VIDEO !== cmd2) {
        if (_window.AUTHENTICATE !== cmd2) {
          if (_window.GET_PROVIDER_ACCESS_TOKEN !== cmd2) {
            obj6 = {};
            const merged5 = Object.assign(tmp3);
          }
        }
        const obj7 = { data: obj8 };
        const merged6 = Object.assign(tmp3);
        obj8 = { access_token: removed };
        const merged7 = Object.assign(tmp3.data);
        obj6 = obj7;
      }
    }
    const obj9 = { data: removed };
    const merged8 = Object.assign(tmp3);
    obj6 = obj9;
  }
  return tmp14;
};
