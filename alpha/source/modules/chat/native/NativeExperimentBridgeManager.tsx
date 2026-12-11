// Module ID: 20970
// Function ID: 20971
// Name: NativeExperimentBridgeManager
// Dependencies: [5, 17, 1248, 2196, 502, 8950, 1381, 11633, 504, 9831, 1258, 20971, 1287, 7619, 2]

// Module 20970 (NativeExperimentBridgeManager)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import IOSAnchoredChatScrollerExperiment from "IOSAnchoredChatScrollerExperiment" /* 9831 */;
import NotificationLoadMessagesExperimentDefault from "NotificationLoadMessagesExperiment" /* 20971 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import MediaPlaybackExperiment_mod from "MediaPlaybackExperiment" /* 8950 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7619 */;
import size from "module_2" /* 2 */;

let c1, c2, result;

let tmp;
const YYTextReplacementExperiment = tmp(11633);
function initializeExperiments() {
  return obj(...arguments);
}
function syncYYTextReplacementExperiment() {
  const obj = PlatformUtils;
  if (obj.isIOS()) {
    const tmp3 = c9;
    if (tmp3) {
      const NSUserDefaultsBridge = NativeModules.NSUserDefaultsBridge;
      const tmpResult = YYTextReplacementExperiment;
      result = tmpResult.shouldEnableYYTextReplacement({ location: "NativeExperimentBridgeManager" });
      let prop;
      if (NSUserDefaultsBridge != null) {
        prop = NSUserDefaultsBridge.setShouldEnableYYTextReplacement;
      }
      const tmp8 = null != prop && result !== result;
      if (tmp8) {
        const result1 = NSUserDefaultsBridge.setShouldEnableYYTextReplacement(result);
      }
    }
  }
}
let headers = function _initializeExperiments() {
  let obj = _asyncToGenerator(async (arg0, value) => {
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c2 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_0 = tmp3;
            c1 = 1;
            c2 = 1;
            const obj4 = { value: get_initialized.Store.initialized, done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c9 = true;
          closure_128_10();
          c2 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp9) {
        c2 = 3;
        throw tmp9;
      }
    }
  });
  return obj(...arguments);
};
function updateIOSExperiments() {
  const obj = PlatformUtils;
  if (obj.isIOS()) {
    const tmp3 = c9;
    if (tmp3) {
      const NSUserDefaultsBridge = NativeModules.NSUserDefaultsBridge;
      const tmpResult = YYTextReplacementExperiment;
      result = tmpResult.shouldEnableYYTextReplacement({ location: "NativeExperimentBridgeManager" });
      let prop;
      if (NSUserDefaultsBridge != null) {
        prop = NSUserDefaultsBridge.setShouldEnableYYTextReplacement;
      }
      const tmp8 = null != prop && result !== result;
      if (tmp8) {
        const result1 = NSUserDefaultsBridge.setShouldEnableYYTextReplacement(result);
      }
    }
  }
  const NSUserDefaultsBridge2 = NativeModules.NSUserDefaultsBridge;
  if (NSUserDefaultsBridge2 != null) {
    const setShouldUseAnchoredChatScroller = NSUserDefaultsBridge2.setShouldUseAnchoredChatScroller;
    if (setShouldUseAnchoredChatScroller != null) {
      const tmpResult2 = IOSAnchoredChatScrollerExperiment;
      const result2 = setShouldUseAnchoredChatScroller(tmpResult2.shouldUseIOSAnchoredChatScroller({ location: "NativeExperimentBridgeManager" }));
    }
  }
  const RNVVideo = tmp11.RNVVideo;
  if (RNVVideo != null) {
    const result3 = RNVVideo.setOptimizeConfigureAudio(true);
  }
  const RNVVideo2 = tmp11.RNVVideo;
  if (RNVVideo2 != null) {
    const result4 = RNVVideo2.setUseBackgroundProgressQueue(true);
  }
}
function updateAndroidExperiments() {
  let obj2;
  let obj6;
  headers = { "X-Super-Properties": obj2.getSuperPropertiesBase64(), "X-Fingerprint": AuthenticationStore.getFingerprint(), "X-Installation-ID": AuthenticationStore.getInstallationForTracking(), "X-Discord-Locale": LocaleStore.locale };
  obj2 = AnalyticsUtilsDefault;
  const obj4 = NotificationLoadMessagesExperimentDefault;
  const config = obj4.getConfig({ location: "NativeExperimentBridgeManager" });
  const NativeCacheModule = NativeModules.NativeCacheModule;
  const obj3 = AuthenticationStore;
  if (NativeCacheModule != null) {
    const _JSON = JSON;
    const setItem = NativeCacheModule.setItem;
    const obj5 = { headers, userId: obj3.getId(), enabled: tmp3, apiBaseUrl: obj6.getAPIBaseURL(), urlQueryParams: "?limit=" + tmp4, cooldownMs: tmp5, debounceMs: tmp6 };
    const _HermesInternal = HermesInternal;
    obj6 = HTTPUtils;
    result = setItem("notificationNetworkRequest", stringify(obj5));
  }
}
const NativeModules = react_native.NativeModules;
let MediaPlaybackExperiment = MediaPlaybackExperiment_mod;
MediaPlaybackExperiment = MediaPlaybackExperiment.initializeMediaPlaybackExperiment();
let c9 = false;
let tmp3 = !initializeExperiments();
class NativeExperimentBridgeManager extends AutomaticLifecycleManager {
  constructor() {
    let tmp5;
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    const obj = PlatformUtils;
    if (obj.isIOS()) {
      tmp5 = updateIOSExperiments;
    } else {
      const tmp3Result = PlatformUtils;
      tmp5 = tmp3Result.isAndroid() ? updateAndroidExperiments : (() => {

      });
    }
    applyArgumentsResult.handleUpdate = tmp5;
    const items = [ApexExperimentStore, syncYYTextReplacementExperiment];
    const items1 = [items];
    applyArgumentsResult.stores = new Map(items1);
    applyArgumentsResult.actions = { APP_STATE_UPDATE: syncYYTextReplacementExperiment, POST_CONNECTION_OPEN: applyArgumentsResult.handleUpdate };
    new Map(items1);
    return applyArgumentsResult;
  }
}
const nativeExperimentBridgeManager = new NativeExperimentBridgeManager();
let result1 = size.fileFinishedImporting("modules/chat/native/NativeExperimentBridgeManager.tsx");

export default nativeExperimentBridgeManager;
