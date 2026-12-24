// Module ID: 16807
// Function ID: 16808
// Name: App
// Dependencies: [19, 16808, 502, 9497, 16086, 16107, 16809, 16137, 9825, 16471, 16810, 16811, 12909, 9999, 2188, 5397, 16812, 7487, 16813, 16815, 21, 16816, 5905, 16822, 16826, 16827, 11510, 16836, 15646, 16838, 16841, 10688, 16938, 16946, 16949, 9105, 16952, 16954, 16958, 16961, 16962, 16963, 16965, 15990, 16966, 1383, 6767, 14979, 504, 6072, 16968, 13832, 9, 12360, 16970, 18665, 2]
// Exports: default

// Module 16807 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5905 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6072 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9105 */;
import GPlayManagerDefault from "GPlayManager" /* 10688 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11510 */;
import StartupProfilerDefault from "StartupProfiler" /* 12360 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15646 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15990 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16816 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16822 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16826 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16827 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16836 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16838 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16841 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16938 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16946 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16949 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16952 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16954 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16958 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16961 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16962 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16963 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16965 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16966 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16968 */;
import AppContainerDefault from "AppContainer" /* 16970 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16808 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9497 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 16086 */;
import RequestReviewStore from "RequestReviewStore" /* 16107 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16809 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 16137 */;
import PromotionsStore from "PromotionsStore" /* 9825 */;
import BitRateStore from "BitRateStore" /* 16471 */;
import ShareStore from "ShareStore" /* 16810 */;
import PermissionVADStore from "PermissionVADStore" /* 16811 */;
import InteractionModalStore from "InteractionModalStore" /* 12909 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9999 */;
import SubscriptionStore from "SubscriptionStore" /* 2188 */;
import AccessibilityStore from "AccessibilityStore" /* 5397 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16812 */;
import PhoneStore from "PhoneStore" /* 7487 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16813 */;
import MemoryExperiment from "MemoryExperiment" /* 16815 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6767);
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
          const tmp9Result = tmp9(13832);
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
  return <tmp7 profile={stateFromStores(12360).Profiles.App}>{null}</tmp7>;
};
