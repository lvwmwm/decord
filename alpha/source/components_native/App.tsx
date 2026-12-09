// Module ID: 16274
// Function ID: 16275
// Name: App
// Dependencies: [19, 16275, 502, 9254, 15570, 15583, 16276, 15613, 9583, 15937, 16277, 16278, 12370, 9755, 2185, 5205, 16279, 7284, 16280, 16282, 21, 16283, 5707, 16289, 16293, 16294, 11009, 16303, 15224, 16305, 16308, 10441, 16416, 16424, 16427, 8866, 16430, 16432, 16436, 16438, 16439, 16440, 16442, 15478, 16443, 1381, 6566, 14506, 504, 5873, 16445, 13344, 9, 11859, 16447, 18116, 2]
// Exports: default

// Module 16274 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5707 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5873 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8866 */;
import GPlayManagerDefault from "GPlayManager" /* 10441 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11009 */;
import StartupProfilerDefault from "StartupProfiler" /* 11859 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15224 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15478 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16283 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16289 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16293 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16294 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16303 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16305 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16308 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16416 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16424 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16427 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16430 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16432 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16436 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16438 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16439 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16440 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16442 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16443 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16445 */;
import AppContainerDefault from "AppContainer" /* 16447 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16275 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9254 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15570 */;
import RequestReviewStore from "RequestReviewStore" /* 15583 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16276 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15613 */;
import PromotionsStore from "PromotionsStore" /* 9583 */;
import BitRateStore from "BitRateStore" /* 15937 */;
import ShareStore from "ShareStore" /* 16277 */;
import PermissionVADStore from "PermissionVADStore" /* 16278 */;
import InteractionModalStore from "InteractionModalStore" /* 12370 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9755 */;
import SubscriptionStore from "SubscriptionStore" /* 2185 */;
import AccessibilityStore from "AccessibilityStore" /* 5205 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16279 */;
import PhoneStore from "PhoneStore" /* 7284 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16280 */;
import MemoryExperiment from "MemoryExperiment" /* 16282 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6566);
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
          const tmp9Result = tmp9(13344);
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
  return <tmp7 profile={stateFromStores(11859).Profiles.App}>{null}</tmp7>;
};
