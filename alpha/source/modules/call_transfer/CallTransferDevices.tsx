// Module ID: 18716
// Function ID: 18717
// Name: CallTransferDevices
// Dependencies: [5, 5408, 15558, 18717, 18718, 3529, 504, 1113, 2]
// Exports: getLocalTransferDeviceInfo, useTransferDevice

// Module 18716 (CallTransferDevices)
import _modDef3529 from "module_3529" /* 3529 */;
import DeviceType from "DeviceType" /* 18717 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import SessionsStore from "SessionsStore" /* 5408 */;
import CallTransferStore from "CallTransferStore" /* 15558 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, c4;

function getFormFactor(arg0, arg1, arg2) {
  if (DeviceType.DeviceType.TABLET === arg0) {
    return "tablet";
  } else if (DeviceType.DeviceType.LAPTOP === arg0) {
    return "laptop";
  } else if (DeviceType.DeviceType.DESKTOP === arg0) {
    return "desktop";
  } else {
    if (DeviceType.DeviceType.COMPUTER !== arg0) {
      if (null !== arg0) {
        return "phone";
      }
    }
    let str4 = "phone";
    if ("ios" !== arg1) {
      str4 = "phone";
      if ("android" !== arg1) {
        let str6 = "desktop";
        if (arg2) {
          str6 = "laptop";
        }
        str4 = str6;
      }
    }
    return str4;
  }
}
let obj = function _getLocalTransferDeviceInfo() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let name;
    let obj5;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj = { value, done: true };
        return obj;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let other_str;
        let platform;
        let isMatch;
        let closure_3;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj2 = { value, done: true };
            return obj2;
          } else {
            let closure_2 = tmp;
            other_str = undefined;
            platform = undefined;
            isMatch = undefined;
            closure_3 = undefined;
            c3 = 1;
            c4 = 1;
            const obj3 = { value: obj5.getDeviceIdentity(), done: false };
            obj5 = require("getDeviceIdentity");
            return obj3;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          other_str = value;
          let tmp10 = null;
          if (null != other_str.os) {
            tmp10 = closure_130_6[other_str.os];
          }
          other_str = tmp10;
          if (tmp10 == null) {
            other_str = "other";
          }
          platform = other_str;
          isMatch = "windows" === platform && null != other_str.name && closure_130_5.test(other_str.name);
          let tmp21 = isMatch;
          if (tmp21) {
            let startsWithResult;
            if (other_str.name != null) {
              const formatted = str3.toUpperCase();
              startsWithResult = formatted.startsWith("LAPTOP-");
            }
            tmp21 = true === startsWithResult;
          }
          closure_3 = tmp21;
          const obj6 = { platform, formFactor: closure_130_7(other_str.type, platform, closure_3), name };
          name = null;
          if (!isMatch) {
            name = other_str.name;
          }
          c4 = 3;
          const obj7 = { value: obj6, done: true };
          return obj7;
        }
      } catch (tmp37) {
        c4 = 3;
        throw tmp37;
      }
    }
  });
  return obj(...arguments);
};
const re5 = /^(DESKTOP|LAPTOP)-[A-Z0-9]{7}$/i;
let closure_6 = { ios: "ios", android: "android", macos: "mac", windows: "windows", linux: "linux" };
obj = { iphone: _modDef3529.IOfV3x, ipad: _modDef3529.iDW5G5, android_phone: _modDef3529.zKgXUd, android_tablet: _modDef3529.SdgFJP, mac: _modDef3529.PLgAGy, macbook: _modDef3529.bhO39t, windows_desktop: _modDef3529.lkFZEk, windows_laptop: _modDef3529.BqYryl, linux_desktop: _modDef3529.RwbjOr, linux_laptop: _modDef3529["Vg/Uvb"], laptop: _modDef3529.Wm4OMS, desktop: _modDef3529.oRVh5u, browser: _modDef3529["s4p+ge"] };
let items = [SessionsStore, CallTransferStore];
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferDevices.tsx");

export function getLocalTransferDeviceInfo() {
  return obj(...arguments);
}
export function useTransferDevice(dockedSessionId) {
  _require = dockedSessionId;
  const tmp = _require;
  obj = require("get initialized");
  items = [dockedSessionId];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let formFactor;
    let platform;
    let str28;
    let str35;
    let str45;
    let deviceInfo;
    if (null != dockedSessionId) {
      deviceInfo = CallTransferStore.getDeviceInfo(tmp);
    }
    if (null == deviceInfo) {
      let tmp7 = null;
      if (null != dockedSessionId) {
        const sessionById = SessionsStore.getSessionById(tmp);
        let clientInfo;
        if (sessionById != null) {
          clientInfo = sessionById.clientInfo;
        }
        tmp7 = clientInfo;
      }
      let client;
      if (tmp7 != null) {
        client = tmp7.client;
      }
      let str2 = "web";
      if ("web" !== client) {
        let str4;
        if (tmp7 != null) {
          const str3 = tmp7.os;
          str4 = str3.toLowerCase();
        }
        if (str4 == null) {
          str4 = "";
        }
        let str5 = "ios";
        if ("ios" !== str4) {
          let str14 = "android";
          if ("android" !== str4) {
            let str7 = "windows";
            if (!str4.includes("win")) {
              let str9 = "mac";
              if (!str4.includes("mac")) {
                str9 = "mac";
                if (!str4.includes("osx")) {
                  str9 = "mac";
                  if (!str4.includes("darwin")) {
                    let str13 = "other";
                    if (str4.includes("linux")) {
                      str13 = "linux";
                    }
                    str9 = str13;
                  }
                }
              }
              str7 = str9;
            }
            str14 = str7;
          }
          str5 = str14;
        }
        str2 = str5;
      }
      let client1;
      obj = { platform: str2, formFactor: str28, name: null };
      if (tmp7 != null) {
        client1 = tmp7.client;
      }
      let str15 = "web";
      if ("web" !== client1) {
        let str17;
        if (tmp7 != null) {
          const str16 = tmp7.os;
          str17 = str16.toLowerCase();
        }
        if (str17 == null) {
          str17 = "";
        }
        let str18 = "ios";
        if ("ios" !== str17) {
          let str27 = "android";
          if ("android" !== str17) {
            let str20 = "windows";
            if (!str17.includes("win")) {
              let str22 = "mac";
              if (!str17.includes("mac")) {
                str22 = "mac";
                if (!str17.includes("osx")) {
                  str22 = "mac";
                  if (!str17.includes("darwin")) {
                    let str26 = "other";
                    if (str17.includes("linux")) {
                      str26 = "linux";
                    }
                    str22 = str26;
                  }
                }
              }
              str20 = str22;
            }
            str27 = str20;
          }
          str18 = str27;
        }
        str15 = str18;
      }
      str28 = "browser";
      if ("web" !== str15) {
        let client2;
        if (tmp7 != null) {
          client2 = tmp7.client;
        }
        if ("mobile" !== client2) {
          let str31;
          if ("ios" !== str15) {
            str31 = "desktop";
          }
          str28 = str31;
        }
        str31 = "phone";
      }
      deviceInfo = obj;
    }
    const obj2 = { name: deviceInfo.name, kind: str35, glyph: str45 };
    ({ platform, formFactor } = deviceInfo);
    if ("ios" === platform) {
      let str43 = "iphone";
      if ("tablet" === formFactor) {
        str43 = "ipad";
      }
      str35 = str43;
    } else if ("android" === platform) {
      let str41 = "android_phone";
      if ("tablet" === formFactor) {
        str41 = "android_tablet";
      }
      str35 = str41;
    } else {
      let str40 = "mac";
      if ("mac" === platform) {
        if ("laptop" === formFactor) {
          str40 = "macbook";
        }
        str35 = str40;
      } else if ("windows" === platform) {
        let str39 = "windows_desktop";
        if ("laptop" === formFactor) {
          str39 = "windows_laptop";
        }
        str35 = str39;
      } else if ("linux" === platform) {
        let str38 = "linux_desktop";
        if ("laptop" === formFactor) {
          str38 = "linux_laptop";
        }
        str35 = str38;
      } else {
        str35 = "browser";
        if ("web" !== platform) {
          if ("other" === platform) {
            let str37 = "desktop";
            if ("laptop" === formFactor) {
              str37 = "laptop";
            }
            str35 = str37;
          }
        }
      }
    }
    const formFactor2 = deviceInfo.formFactor;
    str45 = "phone";
    if ("tablet" !== formFactor2) {
      str45 = "phone";
      if ("phone" !== formFactor2) {
        let str46 = "computer";
        if ("desktop" !== formFactor2) {
          str46 = formFactor2;
        }
        str45 = str46;
      }
    }
    return obj2;
  }, items);
  let name = stateFromStoresObject.name;
  const glyph = stateFromStoresObject.glyph;
  if (name == null) {
    const intl = tmp(1113).intl;
    name = intl.string(obj[tmp4]);
  }
  return { name, glyph };
}
