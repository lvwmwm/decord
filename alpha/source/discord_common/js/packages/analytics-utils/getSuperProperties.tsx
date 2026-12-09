// Module ID: 1351
// Function ID: 1352
// Name: getSuperProperties
// Dependencies: [1352, 1353, 1354, 1355, 1356, 1357, 1358, 1359, 1360, 1361, 510, 1362, 1349, 2]
// Exports: extendSuperProperties, getCampaignParams, getSuperProperties, getSuperPropertiesBase64

// Module 1351 (getSuperProperties)
import Storage7 from "Storage" /* 510 */;
import encodeProperties from "encodeProperties" /* 1349 */;
import react_native from "react-native" /* 1352 */;
import react_native2 from "react-native" /* 1353 */;
import getOSVersionProperties from "getOSVersionProperties" /* 1354 */;
import ClientModDetectionUtils from "ClientModDetectionUtils" /* 1355 */;
import clientLaunchId from "clientLaunchId" /* 1356 */;
import _modDef1357 from "module_1357" /* 1357 */;
import react_native3 from "react-native" /* 1358 */;
import DesignIds from "DesignIds" /* 1360 */;
import utils_PlatformUtils from "utils/PlatformUtils" /* 1361 */;
import size from "module_2" /* 2 */;

let closure_5;

let _module1;
let obj;
function getCachedSuperProperties() {
  let constants;
  let obj7;
  let str;
  const Storage = Storage7.Storage;
  const value = Storage.get(deviceProperties);
  let tmp5 = null != value;
  const tmp3 = deviceProperties;
  if (tmp5) {
    const Storage2 = tmp(510).Storage;
    tmp5 = 1 === Storage2.get(devicePropertiesVersion);
  }
  let tmp7 = value;
  if (!tmp5) {
    const tmp9 = getDeviceProperties();
    const Storage3 = tmp(510).Storage;
    const result = Storage3.set(tmp3, tmp9);
    const Storage4 = tmp(510).Storage;
    const result1 = Storage4.set(devicePropertiesVersion, 1);
    tmp7 = tmp9;
  }
  const Storage5 = tmp(510).Storage;
  let value3 = Storage5.get(referralProperties);
  if (null == value3) {
    obj = {};
    const Storage6 = tmp(510).Storage;
    const result2 = Storage6.set(tmp13, obj);
    value3 = obj;
  }
  const SessionStorage = tmp(1362).SessionStorage;
  let value4 = SessionStorage.get(tmp13);
  if (null == value4) {
    const obj2 = {};
    const obj3 = {};
    const _Object = Object;
    const keys = Object.keys(obj2);
    const mapped = keys.map((item) => {
      obj3["" + item + "_current"] = obj2[item];
      return obj2[item];
    });
    const SessionStorage2 = tmp(1362).SessionStorage;
    const result3 = SessionStorage2.set(tmp13, obj3);
    value4 = obj3;
  }
  const obj4 = {};
  const merged = Object.assign(tmp7);
  const obj5 = { browser_user_agent: window.navigator.userAgent || "", browser_version: _modDef1357.version || "" };
  _modDef1357.version || "";
  if (null == constants) {
    const _default = react_native2.default;
    constants = _default.getConstants();
  }
  if (null != constants) {
    const obj6 = {};
    const merged1 = Object.assign(obj5);
    const getNativeOSVersionProperties = tmp(1354).getNativeOSVersionProperties;
    getOSVersionProperties;
    const tmpResult2 = utils_PlatformUtils;
    const merged2 = Object.assign(getNativeOSVersionProperties(tmp24, tmpResult2.isIOS()));
    obj7 = obj6;
  } else {
    obj7 = { os_version: str };
    const merged3 = Object.assign(obj5);
    const tmp22Result = _modDef1357;
    str = undefined;
    if (tmp22Result != null) {
      const os = tmp22Result.os;
      if (os != null) {
        str = os.version;
      }
    }
    if (str == null) {
      str = "";
    }
  }
  const merged4 = Object.assign(obj7);
  const merged5 = Object.assign(value3);
  const merged6 = Object.assign(value4);
  return obj4;
}
function getContextualSuperProperties() {
  let constants;
  let obj2;
  obj = { client_build_number: parseInt("35920600000000", 10), client_event_source: null, has_client_mods: obj2.usesClientMods(), client_launch_id: clientLaunchId.clientLaunchId };
  let buildNumber;
  if (DiscordNative != null) {
    const app = DiscordNative.app;
    buildNumber = app.getBuildNumber();
  }
  let isNaNResult = null == buildNumber;
  if (!isNaNResult) {
    const _isNaN = isNaN;
    isNaNResult = isNaN(buildNumber);
  }
  if (!isNaNResult) {
    obj.native_build_number = buildNumber;
  }
  obj2 = ClientModDetectionUtils;
  if (null == constants) {
    const _default = react_native2.default;
    constants = _default.getConstants();
  }
  let installSource;
  if (constants != null) {
    installSource = constants.installSource;
  }
  if (null != installSource) {
    obj.install_source = installSource;
  }
  return obj;
}
function getOS() {
  const _default = react_native3.default;
  let isMetaQuestResult;
  if (_default != null) {
    isMetaQuestResult = _default.isMetaQuest();
  }
  let str = "Android";
  if (true === isMetaQuestResult) {
    str = "Horizon OS";
  }
  return str;
}
function getBrowser() {
  let userAgent;
  let vendor;
  ({ userAgent, vendor } = window.navigator);
  const _default = react_native3.default;
  let isMetaQuestResult;
  if (_default != null) {
    isMetaQuestResult = _default.isMetaQuest();
  }
  let str = "Discord Android";
  if (true === isMetaQuestResult) {
    str = "Discord VR";
  }
  return str;
}
function getDevice() {
  let constants;
  let str5;
  if (null == constants) {
    const _default = react_native2.default;
    constants = _default.getConstants();
  }
  if (null != constants) {
    str5 = constants.device;
  } else {
    str5 = "BlackBerry";
    const obj5 = /(BlackBerry|PlayBook|BB10)/i;
    if (!obj5.test(userAgent)) {
      let str = "Windows Phone";
      obj = /Windows Phone/i;
      if (!obj.test(userAgent)) {
        let str2 = "Android";
        const obj2 = /Android/;
        if (!obj2.test(userAgent)) {
          let str3 = "iPhone";
          const obj3 = /iPhone/;
          if (!obj3.test(userAgent)) {
            let str4 = "";
            const obj4 = /iPad/;
            if (obj4.test(userAgent)) {
              str4 = "iPad";
            }
            str3 = str4;
          }
          str2 = str3;
        }
        str = str2;
      }
      str5 = str;
    }
  }
  return str5;
}
function getDeviceProperties() {
  let DeviceVendorID;
  let ReleaseChannel;
  let Version;
  let obj2;
  let tmp;
  function getDeviceModelName() {
    const _default = react_native2.default;
    return _default.getConstants().deviceModel;
  }
  obj = { os: tmp, browser: getBrowser(), device: getDevice(), device_model_name: getDeviceModelName(), system_locale: getSystemLocale(), has_client_mods: obj2.usesClientMods() };
  tmp = getOS();
  obj2 = ClientModDetectionUtils;
  try {
    let _default = tmp2(1359).default;
    const constants = _default.getConstants();
    let str = "";
    ({ Version, ReleaseChannel, DeviceVendorID } = constants);
    if ("Android" === tmp) {
      str = " - rn";
    }
    obj.client_version = Version + str;
    obj.release_channel = ReleaseChannel;
    obj.device_vendor_id = DeviceVendorID;
    obj.design_id = DesignIds.DesignIds.DESIGN_TABS_IA;
  } catch (err) {
  }
  return obj;
}
const getSystemLocale = react_native.getSystemLocale;
const deviceProperties = "deviceProperties";
const devicePropertiesVersion = "devicePropertiesVersion";
const referralProperties = "referralProperties";
if (null != DiscordNative) {
  let app = DiscordNative.app;
  const platform = DiscordNative.process.platform;
  const app2 = DiscordNative.app;
  const version = app.getVersion();
  const release = DiscordNative.os.release;
  const arch = DiscordNative.os.arch;
  const appArch = DiscordNative.os.appArch;
  let str4 = app2.getReleaseChannel();
  let str3 = "Windows";
  let str7 = "win32";
  const systemLocale = getSystemLocale();
  if ("win32" !== platform) {
    let str = "darwin";
    if ("darwin" === platform) {
      str3 = "Mac OS X";
    } else {
      let str2 = "linux";
      str3 = "linux" === platform ? "Linux" : platform;
    }
  }
  obj = { os: str3, browser: "Discord Client", release_channel: str4, client_version: version, os_arch: arch, app_arch: appArch, system_locale: systemLocale, has_client_mods: _module1.usesClientMods(), client_launch_id: clientLaunchId.clientLaunchId };
  if (!str4) {
    str4 = "unknown";
  }
  const _module = getOSVersionProperties;
  const tmp2 = obj;
  let merged = Object.assign(_module.getDesktopOSVersionProperties(platform, release, DiscordNative.os.systemVersion));
  _module1 = ClientModDetectionUtils;
  const name = _modDef1357.name;
  let toLocaleLowerCaseResult;
  if (name != null) {
    toLocaleLowerCaseResult = name.toLocaleLowerCase();
  }
  let str5 = "electron";
  if ("electron" === toLocaleLowerCaseResult) {
    let tmp5 = obj;
    tmp5.browser_user_agent = _modDef1357.ua || "";
    let tmp7 = obj;
    const tmp6 = _modDef1357.ua || "";
    tmp7.browser_version = _modDef1357.version || "";
    const tmp8 = _modDef1357.version || "";
  }
  if ("linux" === platform) {
    const crashReporter = DiscordNative.crashReporter;
    const metadata = crashReporter.getMetadata();
    obj.window_manager = metadata.wm;
    obj.distro = metadata.distro;
    const tmp13 = obj;
    obj.runtime_environment = metadata.runtime_environment;
    obj.display_server = metadata.display_server;
  } else if ("win32" === platform) {
    let str8 = DiscordNative.os.buildRevision;
    if (null != str8) {
      let tmp9 = obj;
      obj.os_build_revision = str8.toString();
    }
  }
}
let closure_15 = "utm_source utm_medium utm_campaign utm_content utm_term".split(" ");
if (null == obj) {
  try {
    obj = getCachedSuperProperties();
  } catch (err) {
    obj = {};
  }
}
function extendSuperProperties(arg0) {
  obj = {};
  const merged = Object.assign(obj);
  const merged1 = Object.assign(arg0);
  const obj2 = encodeProperties;
  closure_5 = obj2.encodeProperties(obj);
}
let result = extendSuperProperties(getContextualSuperProperties());
let result1 = size.fileFinishedImporting("../discord_common/js/packages/analytics-utils/getSuperProperties.tsx");

export { getOS };
export { getBrowser };
export { getDevice };
export function getCampaignParams(arg0) {
  let closure_0 = arg0;
  obj = {};
  const item = closure_15.forEach(function(item) {
    let str = "";
    if (null != closure_0) {
      const _RegExp = RegExp;
      const _HermesInternal = HermesInternal;
      const self = this;
      const self2 = this;
      const str3 = item.replace(/[[]/, "\\[");
      const regExp = new RegExp("[\\?&]" + str3.replace(/[\]]/, "\\]") + "=([^&#]*)");
      const match = regExp.exec(tmp);
      let str7 = "";
      if (null !== match) {
        if (typeof match[1] === "string") {
          const _decodeURIComponent = decodeURIComponent;
          const str8 = decodeURIComponent(match[1]);
          str7 = str8.replace(/\+/g, " ");
        } else {
          str7 = "";
        }
      }
      str = str7;
    }
    if (str.length > 0) {
      obj[item] = str;
    }
  });
  return obj;
}
export { extendSuperProperties };
export function getSuperProperties() {
  return obj;
}
export function getSuperPropertiesBase64() {
  return closure_5;
}
