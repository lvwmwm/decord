// Module ID: 16234
// Function ID: 16235
// Name: App
// Dependencies: [19, 16235, 502, 9230, 15529, 15542, 16236, 15572, 9559, 15897, 16237, 16238, 12324, 9732, 2184, 5187, 16239, 7267, 16240, 16242, 21, 16243, 5690, 16249, 16253, 16254, 10981, 16263, 15186, 16265, 16268, 10418, 16376, 16384, 16387, 8842, 16390, 16392, 16396, 16398, 16399, 16400, 16402, 15439, 16403, 1381, 6549, 14474, 504, 5856, 16405, 13310, 9, 11816, 16407, 18078, 2]
// Exports: default

// Module 16234 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5690 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5856 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8842 */;
import GPlayManagerDefault from "GPlayManager" /* 10418 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10981 */;
import StartupProfilerDefault from "StartupProfiler" /* 11816 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15186 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15439 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16243 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16249 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16253 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16254 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16263 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16265 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16268 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16376 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16384 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16387 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16390 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16392 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16396 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16398 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16399 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16400 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16402 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16403 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16405 */;
import AppContainerDefault from "AppContainer" /* 16407 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16235 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9230 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15529 */;
import RequestReviewStore from "RequestReviewStore" /* 15542 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16236 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15572 */;
import PromotionsStore from "PromotionsStore" /* 9559 */;
import BitRateStore from "BitRateStore" /* 15897 */;
import ShareStore from "ShareStore" /* 16237 */;
import PermissionVADStore from "PermissionVADStore" /* 16238 */;
import InteractionModalStore from "InteractionModalStore" /* 12324 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9732 */;
import SubscriptionStore from "SubscriptionStore" /* 2184 */;
import AccessibilityStore from "AccessibilityStore" /* 5187 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16239 */;
import PhoneStore from "PhoneStore" /* 7267 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16240 */;
import MemoryExperiment from "MemoryExperiment" /* 16242 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6549);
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
          const tmp9Result = tmp9(13310);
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
  return <tmp7 profile={stateFromStores(11816).Profiles.App}>{null}</tmp7>;
};
