// Module ID: 16679
// Function ID: 16680
// Name: App
// Dependencies: [19, 16680, 502, 9383, 15964, 15984, 16681, 16014, 9711, 16343, 16682, 16683, 12749, 9885, 2187, 5300, 16684, 7391, 16685, 16687, 21, 16688, 5809, 16694, 16698, 16699, 11353, 16708, 15525, 16710, 16713, 10574, 16818, 16826, 16829, 8991, 16832, 16834, 16838, 16841, 16842, 16843, 16845, 15868, 16846, 1382, 6671, 14817, 504, 5976, 16848, 13670, 9, 12203, 16850, 18545, 2]
// Exports: default

// Module 16679 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5809 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5976 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8991 */;
import GPlayManagerDefault from "GPlayManager" /* 10574 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11353 */;
import StartupProfilerDefault from "StartupProfiler" /* 12203 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15525 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15868 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16688 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16694 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16698 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16699 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16708 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16710 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16713 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16818 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16826 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16829 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16832 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16834 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16838 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16841 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16842 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16843 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16845 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16846 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16848 */;
import AppContainerDefault from "AppContainer" /* 16850 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16680 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9383 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15964 */;
import RequestReviewStore from "RequestReviewStore" /* 15984 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16681 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 16014 */;
import PromotionsStore from "PromotionsStore" /* 9711 */;
import BitRateStore from "BitRateStore" /* 16343 */;
import ShareStore from "ShareStore" /* 16682 */;
import PermissionVADStore from "PermissionVADStore" /* 16683 */;
import InteractionModalStore from "InteractionModalStore" /* 12749 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9885 */;
import SubscriptionStore from "SubscriptionStore" /* 2187 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16684 */;
import PhoneStore from "PhoneStore" /* 7391 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16685 */;
import MemoryExperiment from "MemoryExperiment" /* 16687 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6671);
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
          const tmp9Result = tmp9(13670);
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
  return <tmp7 profile={stateFromStores(12203).Profiles.App}>{null}</tmp7>;
};
