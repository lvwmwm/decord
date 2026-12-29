// Module ID: 16879
// Function ID: 16880
// Name: App
// Dependencies: [19, 16880, 502, 9503, 12192, 16177, 16881, 16207, 9831, 16543, 16882, 16883, 12993, 10005, 2188, 5399, 16884, 7490, 16885, 16887, 21, 16888, 5908, 16894, 16898, 16899, 11515, 16908, 15719, 16910, 16913, 10694, 17007, 17015, 17018, 9110, 17021, 17023, 17027, 17030, 17031, 17032, 17034, 16063, 17035, 1383, 6770, 15056, 504, 6075, 17037, 13912, 9, 12446, 17039, 18702, 2]
// Exports: default

// Module 16879 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5908 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6075 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9110 */;
import GPlayManagerDefault from "GPlayManager" /* 10694 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11515 */;
import StartupProfilerDefault from "StartupProfiler" /* 12446 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15719 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 16063 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16888 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16894 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16898 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16899 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16908 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16910 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16913 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 17007 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 17015 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 17018 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 17021 */;
import SoundboardManagerDefault from "SoundboardManager" /* 17023 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 17027 */;
import ICYMIManagerDefault from "ICYMIManager" /* 17030 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 17031 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 17032 */;
import SessionAdManagerDefault from "SessionAdManager" /* 17034 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 17035 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 17037 */;
import AppContainerDefault from "AppContainer" /* 17039 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16880 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9503 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 12192 */;
import RequestReviewStore from "RequestReviewStore" /* 16177 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16881 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 16207 */;
import PromotionsStore from "PromotionsStore" /* 9831 */;
import BitRateStore from "BitRateStore" /* 16543 */;
import ShareStore from "ShareStore" /* 16882 */;
import PermissionVADStore from "PermissionVADStore" /* 16883 */;
import InteractionModalStore from "InteractionModalStore" /* 12993 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 10005 */;
import SubscriptionStore from "SubscriptionStore" /* 2188 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16884 */;
import PhoneStore from "PhoneStore" /* 7490 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16885 */;
import MemoryExperiment from "MemoryExperiment" /* 16887 */;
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
          const tmp9Result = tmp9(13912);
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
  return <tmp7 profile={stateFromStores(12446).Profiles.App}>{null}</tmp7>;
};
