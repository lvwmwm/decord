// Module ID: 15836
// Function ID: 15837
// Name: App
// Dependencies: [19, 15837, 502, 8639, 15184, 15196, 15838, 15215, 9163, 15498, 15839, 15840, 12430, 8309, 2180, 5045, 15841, 7307, 15842, 15844, 21, 15845, 6109, 15851, 15855, 15856, 10357, 15865, 14367, 15867, 15870, 9231, 15977, 15985, 15988, 8809, 15991, 15993, 15997, 15999, 16000, 16001, 16003, 8419, 16004, 1380, 8147, 13829, 504, 6840, 16006, 13392, 9, 12013, 16008, 17665, 2]
// Exports: default

// Module 15836 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1380 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 6109 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6840 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 8419 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8809 */;
import GPlayManagerDefault from "GPlayManager" /* 9231 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10357 */;
import StartupProfilerDefault from "StartupProfiler" /* 12013 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 14367 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 15845 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 15851 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 15855 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 15856 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 15865 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 15867 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 15870 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 15977 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 15985 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 15988 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 15991 */;
import SoundboardManagerDefault from "SoundboardManager" /* 15993 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 15997 */;
import ICYMIManagerDefault from "ICYMIManager" /* 15999 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16000 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16001 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16003 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16004 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16006 */;
import AppContainerDefault from "AppContainer" /* 16008 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 15837 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 8639 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15184 */;
import RequestReviewStore from "RequestReviewStore" /* 15196 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 15838 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15215 */;
import PromotionsStore from "PromotionsStore" /* 9163 */;
import BitRateStore from "BitRateStore" /* 15498 */;
import ShareStore from "ShareStore" /* 15839 */;
import PermissionVADStore from "PermissionVADStore" /* 15840 */;
import InteractionModalStore from "InteractionModalStore" /* 12430 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 8309 */;
import SubscriptionStore from "SubscriptionStore" /* 2180 */;
import AccessibilityStore from "AccessibilityStore" /* 5045 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 15841 */;
import PhoneStore from "PhoneStore" /* 7307 */;
import ICYMISessionStore from "ICYMISessionStore" /* 15842 */;
import MemoryExperiment from "MemoryExperiment" /* 15844 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(8147);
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
          const tmp9Result = tmp9(13392);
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
  return <tmp7 profile={stateFromStores(12013).Profiles.App}>{null}</tmp7>;
};
