// Module ID: 16963
// Function ID: 16964
// Name: App
// Dependencies: [19, 16964, 502, 9501, 12330, 16267, 16965, 16297, 9829, 16627, 16966, 16967, 13119, 10003, 2188, 5399, 16968, 7490, 16969, 16971, 21, 16972, 5908, 16978, 16982, 16983, 11700, 16992, 15823, 16994, 16997, 10692, 17091, 17099, 17102, 9107, 17105, 17107, 17111, 17114, 17115, 17116, 17118, 16154, 17119, 1383, 6770, 15157, 504, 6075, 17121, 14019, 9, 12580, 17123, 18776, 2]
// Exports: default

// Module 16963 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5908 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6075 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9107 */;
import GPlayManagerDefault from "GPlayManager" /* 10692 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11700 */;
import StartupProfilerDefault from "StartupProfiler" /* 12580 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15823 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 16154 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16972 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16978 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16982 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16983 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16992 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16994 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16997 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 17091 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 17099 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 17102 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 17105 */;
import SoundboardManagerDefault from "SoundboardManager" /* 17107 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 17111 */;
import ICYMIManagerDefault from "ICYMIManager" /* 17114 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 17115 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 17116 */;
import SessionAdManagerDefault from "SessionAdManager" /* 17118 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 17119 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 17121 */;
import AppContainerDefault from "AppContainer" /* 17123 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16964 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9501 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 12330 */;
import RequestReviewStore from "RequestReviewStore" /* 16267 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16965 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 16297 */;
import PromotionsStore from "PromotionsStore" /* 9829 */;
import BitRateStore from "BitRateStore" /* 16627 */;
import ShareStore from "ShareStore" /* 16966 */;
import PermissionVADStore from "PermissionVADStore" /* 16967 */;
import InteractionModalStore from "InteractionModalStore" /* 13119 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 10003 */;
import SubscriptionStore from "SubscriptionStore" /* 2188 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16968 */;
import PhoneStore from "PhoneStore" /* 7490 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16969 */;
import MemoryExperiment from "MemoryExperiment" /* 16971 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6770);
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
          const tmp9Result = tmp9(14019);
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
  return <tmp7 profile={stateFromStores(12580).Profiles.App}>{null}</tmp7>;
};
