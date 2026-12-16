// Module ID: 16619
// Function ID: 16620
// Name: VoiceMessagesPlaybackManager
// Dependencies: [17, 2198, 5311, 5334, 1249, 16620, 1194, 5214, 13118, 5832, 5310, 575, 12014, 2128, 572, 16621, 38, 12013, 1114, 5755, 1382, 2]
// Exports: handleVoiceMessageDeleted, pauseCurrentAudioPlayer, playCurrentAudioPlayer

// Module 16619 (VoiceMessagesPlaybackManager)
import react_native from "react-native" /* 17 */;
import _modDef38 from "module_38" /* 38 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import IntlLoaderStore from "IntlLoaderStore" /* 2198 */;
import react_nativeDefault from "react-native" /* 5755 */;
import TextVariants from "TextVariants" /* 5832 */;
import VoiceMessagePlaybackSpeed from "VoiceMessagePlaybackSpeed" /* 12013 */;
import react_nativeDefault2 from "react-native" /* 12014 */;
import VoiceMessageConstants from "VoiceMessageConstants" /* 13118 */;
import MediaPlaybackStore2 from "MediaPlaybackStore" /* 16620 */;
import MediaPlaybackActionCreators from "MediaPlaybackActionCreators" /* 16621 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5334 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1249 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5214 */;
import createStyles from "createStyles" /* 5310 */;
import LifecycleManager from "LifecycleManager" /* 2128 */;
import size from "module_2" /* 2 */;

const MediaPlaybackStore = MediaPlaybackStore2;
let playbackRate;

const AppState = react_native.AppState;
const React3 = IntlLoaderStore.subscribeToIntlLoadingSuccess;
const MediaPlaybackType = MediaPlaybackStore2.MediaPlaybackType;
const PLAYBACK_RATES = VoiceMessageConstants.PLAYBACK_RATES;
const TextVariantsFlat = TextVariants.TextVariantsFlat;
let closure_13 = TextVariantsFlat.find((name) => "body-xs/semibold" === name.name);
let obj = { idleBackground: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, idleText: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT, pressedBackground: nativeDefault.colors.INTERACTIVE_BACKGROUND_HOVER, pressedText: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE, playingBackground: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE, playingText: nativeDefault.unsafe_rawColors.BRAND_200, playingPressedText: nativeDefault.unsafe_rawColors.WHITE };
let closure_14 = createStyles.createNativeStyleProperties(obj);
class VoiceMessagesPlaybackManager extends LifecycleManager {
  constructor() {
    let constants;
    let currentlySelectedChannelId;
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.appState = AppState.currentState;
    applyArgumentsResult.handlePlaybackRateChangeRequested = function handlePlaybackRateChangeRequested() {
      const indexOf = PLAYBACK_RATES.indexOf;
      playbackRate = playbackRate.getPlaybackRate(constants.VOICE_MESSAGE);
      let num = 1;
      const tmp = constants;
      if (PLAYBACK_RATES.includes(playbackRate)) {
        num = playbackRate;
      }
      const result = (indexOf(num) + 1) % arr.length;
      const obj = MediaPlaybackActionCreators;
      obj.setMediaPlaybackRate(PLAYBACK_RATES[result], tmp.VOICE_MESSAGE);
    };
    applyArgumentsResult.syncPlaybackRate = function syncPlaybackRate() {
      let str;
      let str2;
      _modDef38(null != closure_13, "Playback speed typography must exist");
      const obj = VoiceMessagePlaybackSpeed;
      const isVoiceMessagePlaybackSpeedEnabled = obj.getIsVoiceMessagePlaybackSpeedEnabled("VoiceMessagesPlaybackManager");
      let num = 1;
      let num2 = 1;
      const tmp3 = closure_13;
      if (isVoiceMessagePlaybackSpeedEnabled) {
        playbackRate = MediaPlaybackStore.getPlaybackRate(MediaPlaybackType.VOICE_MESSAGE);
        if (PLAYBACK_RATES.includes(playbackRate)) {
          num = playbackRate;
        }
        num2 = num;
      }
      const obj3 = { rate: num2, label: "" + str.replace(/^0/, "") + "X", rateAccessibilityLabel: str2, fontSize: null, lineHeight: null, enabled: isVoiceMessagePlaybackSpeedEnabled, colors: closure_14(ThemeStore.theme) };
      str2 = "";
      str = num2.toString();
      if (isVoiceMessagePlaybackSpeedEnabled) {
        const intl = tmp5(1114).intl;
        const obj5 = { playbackRate: num2 };
        str2 = intl.formatToPlainString(tmp5(1114).t.LgCPMt, obj5);
      }
      ({ size: obj2.fontSize, lineHeight: obj2.lineHeight } = tmp3);
      const json = JSON.stringify(obj3);
      if (json !== require.playbackRateConfiguration) {
        require.playbackRateConfiguration = json;
        const configurePlaybackRate = tmp(12014).configurePlaybackRate;
        react_nativeDefault2;
        if (configurePlaybackRate != null) {
          const result = configurePlaybackRate(obj3);
        }
      }
    };
    applyArgumentsResult.handleSetPrefersReducedMotion = function handleSetPrefersReducedMotion(prefersReducedMotion) {
      const obj = react_nativeDefault;
      const result = obj.handleSetPrefersReducedMotion(prefersReducedMotion.prefersReducedMotion);
    };
    applyArgumentsResult.handleMessageDelete = function handleMessageDelete(arg0) {
      let channelId;
      let id;
      ({ id, channelId } = arg0);
      if (channelId === currentlySelectedChannelId.getCurrentlySelectedChannelId()) {
        const obj = react_nativeDefault2;
        const result = obj.handleVoiceMessageDeleted(id);
      }
    };
    applyArgumentsResult.handleLogout = function handleLogout() {
      const obj = react_nativeDefault2;
      obj.pauseCurrentPlayer(false);
    };
    applyArgumentsResult.handleAppStateChanged = function handleAppStateChanged(state) {
      state = state.state;
      const obj = PlatformUtils;
      if (obj.isAndroid()) {
        const appState = require.appState;
        require.appState = state;
        if ("active" === state) {
          if ("active" !== appState) {
            const obj3 = react_nativeDefault2;
            const result = obj3.maybePlayCurrentPlayer();
          }
        }
        const tmp3 = "active" !== state && "active" === appState;
        if (tmp3) {
          const obj2 = react_nativeDefault2;
          obj2.pauseCurrentPlayer(true);
        }
      }
    };
    return applyArgumentsResult;
  }
  _terminate() {
    const self = this;
    const playbackRateSubscription = this.playbackRateSubscription;
    if (playbackRateSubscription != null) {
      playbackRateSubscription.remove();
    }
    ApexExperimentStore.removeChangeListener(self.syncPlaybackRate);
    ThemeStore.removeChangeListener(self.syncPlaybackRate);
    ClientThemesBackgroundStore.removeChangeListener(self.syncPlaybackRate);
    const unsubscribeIntl = self.unsubscribeIntl;
    if (unsubscribeIntl != null) {
      unsubscribeIntl();
    }
    MediaPlaybackStore.removeChangeListener(self.syncPlaybackRate);
    const obj = DispatcherDefault;
    obj.unsubscribe("LOGOUT", self.handleLogout);
    const obj2 = DispatcherDefault;
    obj2.unsubscribe("POST_CONNECTION_OPEN", self.syncPlaybackRate);
    const obj3 = DispatcherDefault;
    obj3.unsubscribe("MESSAGE_DELETE", self.handleMessageDelete);
    const obj4 = DispatcherDefault;
    obj4.unsubscribe("APP_STATE_UPDATE", self.handleAppStateChanged);
    const obj5 = DispatcherDefault;
    obj5.unsubscribe("ACCESSIBILITY_SET_PREFERS_REDUCED_MOTION", self.handleSetPrefersReducedMotion);
  }
  _initialize() {
    const self = this;
    ApexExperimentStore.addChangeListener(this.syncPlaybackRate);
    ThemeStore.addChangeListener(this.syncPlaybackRate);
    ClientThemesBackgroundStore.addChangeListener(this.syncPlaybackRate);
    MediaPlaybackStore.addChangeListener(this.syncPlaybackRate);
    this.unsubscribeIntl = closure_4(this.syncPlaybackRate);
    const onPlaybackRateChangeRequested = react_nativeDefault2.onPlaybackRateChangeRequested;
    let result;
    react_nativeDefault2;
    if (onPlaybackRateChangeRequested != null) {
      result = onPlaybackRateChangeRequested(self.handlePlaybackRateChangeRequested);
    }
    self.playbackRateSubscription = result;
    self.syncPlaybackRate();
    const tmp5Result = DispatcherDefault;
    const subscription = tmp5Result.subscribe("LOGOUT", self.handleLogout);
    const tmp5Result5 = DispatcherDefault;
    const subscription1 = tmp5Result5.subscribe("POST_CONNECTION_OPEN", self.syncPlaybackRate);
    const tmp5Result6 = DispatcherDefault;
    const subscription2 = tmp5Result6.subscribe("MESSAGE_DELETE", self.handleMessageDelete);
    const tmp5Result7 = DispatcherDefault;
    const subscription3 = tmp5Result7.subscribe("APP_STATE_UPDATE", self.handleAppStateChanged);
    const tmp5Result8 = DispatcherDefault;
    const subscription4 = tmp5Result8.subscribe("ACCESSIBILITY_SET_PREFERS_REDUCED_MOTION", self.handleSetPrefersReducedMotion);
    const obj = { type: "ACCESSIBILITY_SET_PREFERS_REDUCED_MOTION", prefersReducedMotion: AccessibilityStore.rawPrefersReducedMotion };
    const result1 = self.handleSetPrefersReducedMotion(obj);
  }
}
const prototype = VoiceMessagesPlaybackManager.prototype;
const voiceMessagesPlaybackManager = new VoiceMessagesPlaybackManager();
let result = size.fileFinishedImporting("modules/voice_messages/native/VoiceMessagesPlaybackManager.tsx");

export default voiceMessagesPlaybackManager;
export function pauseCurrentAudioPlayer(arg0) {
  const obj = react_nativeDefault2;
  obj.pauseCurrentPlayer(arg0);
}
export function playCurrentAudioPlayer() {
  const obj = react_nativeDefault2;
  const result = obj.maybePlayCurrentPlayer();
}
export function handleVoiceMessageDeleted(id) {
  const obj = react_nativeDefault2;
  const result = obj.handleVoiceMessageDeleted(id);
}
