// Module ID: 16455
// Function ID: 16456
// Name: App
// Dependencies: [19, 16456, 502, 9383, 15746, 15759, 16457, 15789, 9711, 16119, 16458, 16459, 12578, 9885, 2186, 5311, 16460, 7394, 16461, 16463, 21, 16464, 5813, 16470, 16474, 16475, 11154, 16484, 15395, 16486, 16489, 10571, 16597, 16605, 16608, 8994, 16611, 16613, 16617, 16620, 16621, 16622, 16624, 15651, 16625, 1382, 6674, 14675, 504, 5979, 16627, 13507, 9, 12006, 16629, 18328, 2]
// Exports: default

// Module 16455 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5813 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5979 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8994 */;
import GPlayManagerDefault from "GPlayManager" /* 10571 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11154 */;
import StartupProfilerDefault from "StartupProfiler" /* 12006 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15395 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15651 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16464 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16470 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16474 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16475 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16484 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16486 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16489 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16597 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16605 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16608 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16611 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16613 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16617 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16620 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16621 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16622 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16624 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16625 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16627 */;
import AppContainerDefault from "AppContainer" /* 16629 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16456 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9383 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15746 */;
import RequestReviewStore from "RequestReviewStore" /* 15759 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16457 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15789 */;
import PromotionsStore from "PromotionsStore" /* 9711 */;
import BitRateStore from "BitRateStore" /* 16119 */;
import ShareStore from "ShareStore" /* 16458 */;
import PermissionVADStore from "PermissionVADStore" /* 16459 */;
import InteractionModalStore from "InteractionModalStore" /* 12578 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9885 */;
import SubscriptionStore from "SubscriptionStore" /* 2186 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16460 */;
import PhoneStore from "PhoneStore" /* 7394 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16461 */;
import MemoryExperiment from "MemoryExperiment" /* 16463 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6674);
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
          const tmp9Result = tmp9(13507);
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
  return <tmp7 profile={stateFromStores(12006).Profiles.App}>{null}</tmp7>;
};
