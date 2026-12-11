// Module ID: 16334
// Function ID: 16335
// Name: App
// Dependencies: [19, 16335, 502, 9301, 15631, 15644, 16336, 15674, 9629, 15997, 16337, 16338, 12430, 9801, 2185, 5243, 16339, 7323, 16340, 16342, 21, 16343, 5744, 16349, 16353, 16354, 11057, 16363, 15283, 16365, 16368, 10486, 16476, 16484, 16487, 8913, 16490, 16492, 16496, 16498, 16499, 16500, 16502, 15537, 16503, 1381, 6603, 14567, 504, 5910, 16505, 13404, 9, 11915, 16507, 18182, 2]
// Exports: default

// Module 16334 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5744 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5910 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8913 */;
import GPlayManagerDefault from "GPlayManager" /* 10486 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11057 */;
import StartupProfilerDefault from "StartupProfiler" /* 11915 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15283 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15537 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16343 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16349 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16353 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16354 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16363 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16365 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16368 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16476 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16484 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16487 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16490 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16492 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16496 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16498 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16499 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16500 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16502 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16503 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16505 */;
import AppContainerDefault from "AppContainer" /* 16507 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16335 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9301 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15631 */;
import RequestReviewStore from "RequestReviewStore" /* 15644 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16336 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15674 */;
import PromotionsStore from "PromotionsStore" /* 9629 */;
import BitRateStore from "BitRateStore" /* 15997 */;
import ShareStore from "ShareStore" /* 16337 */;
import PermissionVADStore from "PermissionVADStore" /* 16338 */;
import InteractionModalStore from "InteractionModalStore" /* 12430 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9801 */;
import SubscriptionStore from "SubscriptionStore" /* 2185 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16339 */;
import PhoneStore from "PhoneStore" /* 7323 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16340 */;
import MemoryExperiment from "MemoryExperiment" /* 16342 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6603);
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
          const tmp9Result = tmp9(13404);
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
  return <tmp7 profile={stateFromStores(11915).Profiles.App}>{null}</tmp7>;
};
