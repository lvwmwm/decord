// Module ID: 16363
// Function ID: 16364
// Name: App
// Dependencies: [19, 16364, 502, 9306, 15654, 15667, 16365, 15697, 9634, 16026, 16366, 16367, 12445, 9807, 2185, 5245, 16368, 7324, 16369, 16371, 21, 16372, 5744, 16378, 16382, 16383, 11070, 16392, 15303, 16394, 16397, 10494, 16505, 16513, 16516, 8918, 16519, 16521, 16525, 16528, 16529, 16530, 16532, 15559, 16533, 1381, 6604, 14584, 504, 5910, 16535, 13420, 9, 11928, 16537, 18221, 2]
// Exports: default

// Module 16363 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5744 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5910 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8918 */;
import GPlayManagerDefault from "GPlayManager" /* 10494 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11070 */;
import StartupProfilerDefault from "StartupProfiler" /* 11928 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15303 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15559 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16372 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16378 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16382 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16383 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16392 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16394 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16397 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16505 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16513 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16516 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16519 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16521 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16525 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16528 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16529 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16530 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16532 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16533 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16535 */;
import AppContainerDefault from "AppContainer" /* 16537 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16364 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9306 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15654 */;
import RequestReviewStore from "RequestReviewStore" /* 15667 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16365 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15697 */;
import PromotionsStore from "PromotionsStore" /* 9634 */;
import BitRateStore from "BitRateStore" /* 16026 */;
import ShareStore from "ShareStore" /* 16366 */;
import PermissionVADStore from "PermissionVADStore" /* 16367 */;
import InteractionModalStore from "InteractionModalStore" /* 12445 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9807 */;
import SubscriptionStore from "SubscriptionStore" /* 2185 */;
import AccessibilityStore from "AccessibilityStore" /* 5245 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16368 */;
import PhoneStore from "PhoneStore" /* 7324 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16369 */;
import MemoryExperiment from "MemoryExperiment" /* 16371 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6604);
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
          const tmp9Result = tmp9(13420);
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
  return <tmp7 profile={stateFromStores(11928).Profiles.App}>{null}</tmp7>;
};
