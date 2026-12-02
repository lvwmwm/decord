// Module ID: 15894
// Function ID: 15895
// Name: App
// Dependencies: [19, 15895, 502, 8696, 15242, 15254, 15896, 15273, 9220, 15556, 15897, 15898, 12487, 8366, 2180, 5102, 15899, 7364, 15900, 15902, 21, 15903, 6166, 15909, 15913, 15914, 10414, 15923, 14425, 15925, 15928, 9288, 16035, 16043, 16046, 8866, 16049, 16051, 16055, 16057, 16058, 16059, 16061, 8476, 16062, 1380, 8204, 13887, 504, 6897, 16064, 13450, 9, 12070, 16066, 17722, 2]
// Exports: default

// Module 15894 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1380 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 6166 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6897 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 8476 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8866 */;
import GPlayManagerDefault from "GPlayManager" /* 9288 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 10414 */;
import StartupProfilerDefault from "StartupProfiler" /* 12070 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 14425 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 15903 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 15909 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 15913 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 15914 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 15923 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 15925 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 15928 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16035 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16043 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16046 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16049 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16051 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16055 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16057 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16058 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16059 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16061 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16062 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16064 */;
import AppContainerDefault from "AppContainer" /* 16066 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 15895 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 8696 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15242 */;
import RequestReviewStore from "RequestReviewStore" /* 15254 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 15896 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15273 */;
import PromotionsStore from "PromotionsStore" /* 9220 */;
import BitRateStore from "BitRateStore" /* 15556 */;
import ShareStore from "ShareStore" /* 15897 */;
import PermissionVADStore from "PermissionVADStore" /* 15898 */;
import InteractionModalStore from "InteractionModalStore" /* 12487 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 8366 */;
import SubscriptionStore from "SubscriptionStore" /* 2180 */;
import AccessibilityStore from "AccessibilityStore" /* 5102 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 15899 */;
import PhoneStore from "PhoneStore" /* 7364 */;
import ICYMISessionStore from "ICYMISessionStore" /* 15900 */;
import MemoryExperiment from "MemoryExperiment" /* 15902 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(8204);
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
          const tmp9Result = tmp9(13450);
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
  return <tmp7 profile={stateFromStores(12070).Profiles.App}>{null}</tmp7>;
};
