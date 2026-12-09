// Module ID: 16235
// Function ID: 16236
// Name: App
// Dependencies: [19, 16236, 502, 9232, 15530, 15543, 16237, 15573, 9561, 15898, 16238, 16239, 12326, 9734, 2184, 5189, 16240, 7269, 16241, 16243, 21, 16244, 5692, 16250, 16254, 16255, 10983, 16264, 15188, 16266, 16269, 10420, 16377, 16385, 16388, 8844, 16391, 16393, 16397, 16399, 16400, 16401, 16403, 15441, 16404, 1381, 6551, 14476, 504, 5858, 16406, 13312, 9, 11818, 16408, 18079, 2]
// Exports: default

// Module 16235 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5692 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5858 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8844 */;
import GPlayManagerDefault from "GPlayManager" /* 10420 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10983 */;
import StartupProfilerDefault from "StartupProfiler" /* 11818 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15188 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15441 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16244 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16250 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16254 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16255 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16264 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16266 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16269 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16377 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16385 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16388 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16391 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16393 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16397 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16399 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16400 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16401 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16403 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16404 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16406 */;
import AppContainerDefault from "AppContainer" /* 16408 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16236 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9232 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15530 */;
import RequestReviewStore from "RequestReviewStore" /* 15543 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16237 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15573 */;
import PromotionsStore from "PromotionsStore" /* 9561 */;
import BitRateStore from "BitRateStore" /* 15898 */;
import ShareStore from "ShareStore" /* 16238 */;
import PermissionVADStore from "PermissionVADStore" /* 16239 */;
import InteractionModalStore from "InteractionModalStore" /* 12326 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9734 */;
import SubscriptionStore from "SubscriptionStore" /* 2184 */;
import AccessibilityStore from "AccessibilityStore" /* 5189 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16240 */;
import PhoneStore from "PhoneStore" /* 7269 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16241 */;
import MemoryExperiment from "MemoryExperiment" /* 16243 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6551);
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
          const tmp9Result = tmp9(13312);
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
  return <tmp7 profile={stateFromStores(11818).Profiles.App}>{null}</tmp7>;
};
