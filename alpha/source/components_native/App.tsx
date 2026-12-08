// Module ID: 16247
// Function ID: 16248
// Name: App
// Dependencies: [19, 16248, 502, 9238, 15542, 15555, 16249, 15585, 9567, 15910, 16250, 16251, 12334, 9739, 2184, 5190, 16252, 7270, 16253, 16255, 21, 16256, 5693, 16262, 16266, 16267, 10991, 16276, 15199, 16278, 16281, 10428, 16389, 16397, 16400, 8850, 16403, 16405, 16409, 16411, 16412, 16413, 16415, 15452, 16416, 1381, 6552, 14482, 504, 5859, 16418, 13320, 9, 11825, 16420, 18092, 2]
// Exports: default

// Module 16247 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5693 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5859 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8850 */;
import GPlayManagerDefault from "GPlayManager" /* 10428 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10991 */;
import StartupProfilerDefault from "StartupProfiler" /* 11825 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15199 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15452 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16256 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16262 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16266 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16267 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16276 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16278 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16281 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16389 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16397 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16400 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16403 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16405 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16409 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16411 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16412 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16413 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16415 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16416 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16418 */;
import AppContainerDefault from "AppContainer" /* 16420 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16248 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9238 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15542 */;
import RequestReviewStore from "RequestReviewStore" /* 15555 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16249 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15585 */;
import PromotionsStore from "PromotionsStore" /* 9567 */;
import BitRateStore from "BitRateStore" /* 15910 */;
import ShareStore from "ShareStore" /* 16250 */;
import PermissionVADStore from "PermissionVADStore" /* 16251 */;
import InteractionModalStore from "InteractionModalStore" /* 12334 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9739 */;
import SubscriptionStore from "SubscriptionStore" /* 2184 */;
import AccessibilityStore from "AccessibilityStore" /* 5190 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16252 */;
import PhoneStore from "PhoneStore" /* 7270 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16253 */;
import MemoryExperiment from "MemoryExperiment" /* 16255 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6552);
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
          const tmp9Result = tmp9(13320);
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
  return <tmp7 profile={stateFromStores(11825).Profiles.App}>{null}</tmp7>;
};
