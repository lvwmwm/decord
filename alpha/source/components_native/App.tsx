// Module ID: 16619
// Function ID: 16620
// Name: App
// Dependencies: [19, 16620, 502, 9411, 15907, 15923, 16621, 15953, 9739, 16283, 16622, 16623, 12674, 9913, 2187, 5328, 16624, 7419, 16625, 16627, 21, 16628, 5837, 16634, 16638, 16639, 11187, 16648, 15463, 16650, 16653, 10601, 16757, 16765, 16768, 9019, 16772, 16774, 16778, 16781, 16782, 16783, 16785, 15811, 16786, 1382, 6699, 14747, 504, 6004, 16788, 13598, 9, 12049, 16790, 18485, 2]
// Exports: default

// Module 16619 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5837 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6004 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9019 */;
import GPlayManagerDefault from "GPlayManager" /* 10601 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11187 */;
import StartupProfilerDefault from "StartupProfiler" /* 12049 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15463 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15811 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16628 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16634 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16638 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16639 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16648 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16650 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16653 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16757 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16765 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16768 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16772 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16774 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16778 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16781 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16782 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16783 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16785 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16786 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16788 */;
import AppContainerDefault from "AppContainer" /* 16790 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16620 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9411 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15907 */;
import RequestReviewStore from "RequestReviewStore" /* 15923 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16621 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15953 */;
import PromotionsStore from "PromotionsStore" /* 9739 */;
import BitRateStore from "BitRateStore" /* 16283 */;
import ShareStore from "ShareStore" /* 16622 */;
import PermissionVADStore from "PermissionVADStore" /* 16623 */;
import InteractionModalStore from "InteractionModalStore" /* 12674 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9913 */;
import SubscriptionStore from "SubscriptionStore" /* 2187 */;
import AccessibilityStore from "AccessibilityStore" /* 5328 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16624 */;
import PhoneStore from "PhoneStore" /* 7419 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16625 */;
import MemoryExperiment from "MemoryExperiment" /* 16627 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6699);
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
          const tmp9Result = tmp9(13598);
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
  return <tmp7 profile={stateFromStores(12049).Profiles.App}>{null}</tmp7>;
};
