// Module ID: 16107
// Function ID: 16108
// Name: App
// Dependencies: [19, 16108, 502, 9257, 15415, 15428, 16109, 15447, 9587, 15770, 16110, 16111, 12236, 9760, 2183, 5219, 16112, 7293, 16113, 16115, 21, 16116, 5718, 16122, 16126, 16127, 10894, 16136, 15073, 16138, 16141, 10332, 16248, 16256, 16259, 8870, 16262, 16264, 16268, 16270, 16271, 16272, 16274, 15326, 16275, 1381, 6575, 14366, 504, 5884, 16277, 13207, 9, 11726, 16279, 17954, 2]
// Exports: default

// Module 16107 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5718 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5884 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8870 */;
import GPlayManagerDefault from "GPlayManager" /* 10332 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10894 */;
import StartupProfilerDefault from "StartupProfiler" /* 11726 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15073 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15326 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16116 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16122 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16126 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16127 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16136 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16138 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16141 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16248 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16256 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16259 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16262 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16264 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16268 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16270 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16271 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16272 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16274 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16275 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16277 */;
import AppContainerDefault from "AppContainer" /* 16279 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16108 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9257 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15415 */;
import RequestReviewStore from "RequestReviewStore" /* 15428 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16109 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15447 */;
import PromotionsStore from "PromotionsStore" /* 9587 */;
import BitRateStore from "BitRateStore" /* 15770 */;
import ShareStore from "ShareStore" /* 16110 */;
import PermissionVADStore from "PermissionVADStore" /* 16111 */;
import InteractionModalStore from "InteractionModalStore" /* 12236 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9760 */;
import SubscriptionStore from "SubscriptionStore" /* 2183 */;
import AccessibilityStore from "AccessibilityStore" /* 5219 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16112 */;
import PhoneStore from "PhoneStore" /* 7293 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16113 */;
import MemoryExperiment from "MemoryExperiment" /* 16115 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6575);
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
          const tmp9Result = tmp9(13207);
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
  return <tmp7 profile={stateFromStores(11726).Profiles.App}>{null}</tmp7>;
};
