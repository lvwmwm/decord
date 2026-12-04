// Module ID: 16106
// Function ID: 16107
// Name: App
// Dependencies: [19, 16107, 502, 9256, 15414, 15427, 16108, 15446, 9586, 15769, 16109, 16110, 12235, 9759, 2183, 5219, 16111, 7291, 16112, 16114, 21, 16115, 5718, 16121, 16125, 16126, 10893, 16135, 15072, 16137, 16140, 10331, 16247, 16255, 16258, 8869, 16261, 16263, 16267, 16269, 16270, 16271, 16273, 15325, 16274, 1381, 6574, 14365, 504, 5884, 16276, 13206, 9, 11725, 16278, 17952, 2]
// Exports: default

// Module 16106 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5718 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5884 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8869 */;
import GPlayManagerDefault from "GPlayManager" /* 10331 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10893 */;
import StartupProfilerDefault from "StartupProfiler" /* 11725 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15072 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15325 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16115 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16121 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16125 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16126 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16135 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16137 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16140 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16247 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16255 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16258 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16261 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16263 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16267 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16269 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16270 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16271 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16273 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16274 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16276 */;
import AppContainerDefault from "AppContainer" /* 16278 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16107 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9256 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15414 */;
import RequestReviewStore from "RequestReviewStore" /* 15427 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16108 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15446 */;
import PromotionsStore from "PromotionsStore" /* 9586 */;
import BitRateStore from "BitRateStore" /* 15769 */;
import ShareStore from "ShareStore" /* 16109 */;
import PermissionVADStore from "PermissionVADStore" /* 16110 */;
import InteractionModalStore from "InteractionModalStore" /* 12235 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9759 */;
import SubscriptionStore from "SubscriptionStore" /* 2183 */;
import AccessibilityStore from "AccessibilityStore" /* 5219 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16111 */;
import PhoneStore from "PhoneStore" /* 7291 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16112 */;
import MemoryExperiment from "MemoryExperiment" /* 16114 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6574);
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("components_native/App.tsx");

export default function App() {
  const renderApp = TTITrackerDefault.renderApp;
  renderApp.record();
  const effect = react.useEffect(() => {
    let obj = AccessibilityManagerDefault;
    obj.init();
    let obj2 = AccessibilityFocusLockManagerDefault;
    obj2.initialize();
    let obj3 = SystemTelecomManagerDefault;
    obj3.initialize();
    let obj4 = AccessibilityCallManagerDefault;
    obj4.initialize();
    let obj5 = NotificationTokenManagerDefault;
    obj5.initialize();
    let obj6 = ForegroundServiceManagerDefault;
    obj6.initialize();
    let obj7 = VoiceNotificationManagerDefault;
    obj7.initialize();
    let obj8 = SentMessageIntentsHandlerDefault;
    obj8.init();
    let obj9 = UserSettingsProtoManagerDefault;
    obj9.init();
    let obj10 = NativeRPCServerManagerDefault;
    obj10.init();
    let obj11 = GPlayManagerDefault;
    obj11.initialize();
    let obj12 = MobileVoiceOverlayLifecycleManagerDefault;
    obj12.initialize();
    let obj13 = EmbeddedActivitiesNativeManagerDefault;
    obj13.initialize();
    let obj14 = FramesNativeManagerDefault;
    obj14.initialize();
    let obj15 = MediaPlayerMuteManagerDefault;
    obj15.initialize();
    const obj16 = MediaPlayerManagerDefault;
    obj16.initialize();
    const obj17 = SoundboardManagerDefault;
    obj17.initialize();
    const obj18 = VoiceMessagesPlaybackManagerDefault;
    obj18.initialize();
    MobileNativeUpdateStore.ensureInitialized();
    const obj19 = ICYMIManagerDefault;
    obj19.initialize();
    const obj20 = GameRelationshipManagerDefault;
    obj20.initialize();
    const obj21 = CollectiblesMarketingManagerDefault;
    obj21.initialize();
    const obj22 = SessionAdManagerDefault;
    obj22.initialize();
    const obj23 = VoiceEngineStreamingManagerDefault;
    obj23.initialize();
    const obj24 = TouchEventAnalyticsManagerDefault;
    obj24.initialize();
    const obj25 = stateFromStores(dependencyMap[45]);
    const tmp28 = stateFromStores;
    if (obj25.isIOS()) {
      const tmpResult = IosImageTypesManagerDefault;
      tmpResult.initialize();
    }
    const tmp28Result = tmp28(dependencyMap[47]);
    const result = tmp28Result.initializeRouteManagerIfNeeded();
    return () => {
      const obj = closure_1_1(closure_1_2[24]);
      obj.terminate();
      const obj2 = closure_1_1(closure_1_2[22]);
      obj2.terminate();
      const obj3 = closure_1_1(closure_1_2[31]);
      obj3.terminate();
      const obj4 = closure_1_1(closure_1_2[32]);
      obj4.terminate();
      const obj5 = stateFromStores(closure_1_2[47]);
      obj5.cleanupRouteManager();
      const obj6 = closure_1_1(closure_1_2[44]);
      obj6.terminate();
      const obj7 = closure_1_1(closure_1_2[36]);
      obj7.terminate();
      const obj8 = closure_1_1(closure_1_2[35]);
      obj8.terminate();
      const obj9 = closure_1_1(closure_1_2[30]);
      obj9.terminate();
      const obj10 = closure_1_1(closure_1_2[38]);
      obj10.terminate();
      const obj11 = closure_1_1(closure_1_2[39]);
      obj11.terminate();
      const obj12 = closure_1_1(closure_1_2[40]);
      obj12.terminate();
      const obj13 = closure_1_1(closure_1_2[42]);
      obj13.terminate();
      const obj14 = closure_1_1(closure_1_2[43]);
      obj14.terminate();
      const obj15 = closure_1_1(closure_1_2[27]);
      obj15.terminate();
    };
  }, []);
  let stateFromStores;
  let obj = stateFromStores(504);
  const items = [AuthenticationStore];
  stateFromStores = obj.useStateFromStores(items, () => AuthenticationStore.isAuthenticated());
  const items1 = [stateFromStores];
  const effect1 = react.useEffect(function() {
    const tmp = stateFromStores;
    if (tmp) {
      const token = AuthenticationStore.getToken();
      if (null == token) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("Authenticated without a token");
        throw error;
      } else {
        let obj = AuthenticationActionCreatorsDefault;
        obj.startSession(token);
        const obj2 = LocalMessageCacheManagerDefault;
        obj2.initialize();
        const obj3 = PlatformUtils;
        const tmp9 = require;
        if (obj3.isAndroid()) {
          const tmp9Result = tmp9(13206);
          const androidNotificationPermission = tmp9Result.requestAndroidNotificationPermission();
        }
        return () => {
          const obj = closure_1_1(closure_1_2[50]);
          obj.terminate();
        };
      }
    }
  }, items1);
  const effect2 = react.useEffect(() => {
    const tmp = TTITrackerDefault;
    tmp.wasAuthenticated = AuthenticationStore.isAuthenticated();
  }, []);
  const effect3 = react.useEffect(() => {
    const renderAppEffect = TTITrackerDefault.renderAppEffect;
    return renderAppEffect.record();
  }, []);
  StartupProfilerDefault;
  let obj3 = { appEntryKey: "main", children: null };
  AppContainerDefault;
  return <tmp7 profile={stateFromStores(11725).Profiles.App}>{null}</tmp7>;
};
