// Module ID: 16819
// Function ID: 16820
// Name: App
// Dependencies: [19, 16820, 502, 9502, 16097, 16119, 16821, 16149, 9830, 16483, 16822, 16823, 12919, 10004, 2188, 5399, 16824, 7489, 16825, 16827, 21, 16828, 5907, 16834, 16838, 16839, 11515, 16848, 15659, 16850, 16853, 10693, 16950, 16958, 16961, 9109, 16964, 16966, 16970, 16973, 16974, 16975, 16977, 16003, 16978, 1383, 6769, 14991, 504, 6074, 16980, 13842, 9, 12368, 16982, 18679, 2]
// Exports: default

// Module 16819 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5907 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6074 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9109 */;
import GPlayManagerDefault from "GPlayManager" /* 10693 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11515 */;
import StartupProfilerDefault from "StartupProfiler" /* 12368 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15659 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 16003 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16828 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16834 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16838 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16839 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16848 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16850 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16853 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16950 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16958 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16961 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16964 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16966 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16970 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16973 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16974 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16975 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16977 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16978 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16980 */;
import AppContainerDefault from "AppContainer" /* 16982 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16820 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9502 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 16097 */;
import RequestReviewStore from "RequestReviewStore" /* 16119 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16821 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 16149 */;
import PromotionsStore from "PromotionsStore" /* 9830 */;
import BitRateStore from "BitRateStore" /* 16483 */;
import ShareStore from "ShareStore" /* 16822 */;
import PermissionVADStore from "PermissionVADStore" /* 16823 */;
import InteractionModalStore from "InteractionModalStore" /* 12919 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 10004 */;
import SubscriptionStore from "SubscriptionStore" /* 2188 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16824 */;
import PhoneStore from "PhoneStore" /* 7489 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16825 */;
import MemoryExperiment from "MemoryExperiment" /* 16827 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6769);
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
          const tmp9Result = tmp9(13842);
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
  return <tmp7 profile={stateFromStores(12368).Profiles.App}>{null}</tmp7>;
};
