// Module ID: 20450
// Function ID: 20451
// Name: VoicePanelMicButton
// Dependencies: [32, 19, 5489, 5205, 502, 5151, 2139, 5231, 1391, 5491, 21, 3, 5299, 504, 13746, 13745, 14805, 11996, 1661, 20346, 5738, 11984, 19170, 20435, 7412, 7091, 1714, 20451, 20452, 1114, 13011, 5827, 9401, 14776, 2]
// Exports: MicButton, PTTButton

// Module 20450 (VoicePanelMicButton)
import LoggerDefault from "Logger" /* 3 */;
import _mod1714 from "module_1714" /* 1714 */;
import HapticUtils from "HapticUtils" /* 5738 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7091 */;
import MediaEngineActionCreators from "MediaEngineActionCreators" /* 11984 */;
import VoiceActionUtils from "VoiceActionUtils" /* 13745 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import GameConsoleStore from "GameConsoleStore" /* 5489 */;
import ImpersonateStore from "ImpersonateStore" /* 5205 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import MediaEngineStore from "MediaEngineStore" /* 2139 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import UserStore from "UserStore" /* 1391 */;
import VoiceStateStore from "VoiceStateStore" /* 5491 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, activateResult, channel, currentUser, info;

let closure_14;
let closure_15;
let map1;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ jsx: map1, Fragment: closure_14, jsxs: closure_15 } = Fragment);
let tmp3 = new LoggerDefault("VoicePanelMicButton");
let closure_16 = tmp3;
let closure_17 = createStyles.createStyles({ text: { position: "absolute", left: 0, right: 0, bottom: 4, textAlign: "center", opacity: 0.5 } });
let closure_18 = { code: "(function VoicePanelMicButtonTsx1(event,manager){let[workletStateBegan,scheduleOnRN,handleDragStart]=this.__closure;if(event.state!==workletStateBegan)return;manager.activate();scheduleOnRN(handleDragStart);})" };
let closure_19 = { code: "(function VoicePanelMicButtonTsx2(){let[scheduleOnRN,handleGestureEnd]=this.__closure;scheduleOnRN(handleGestureEnd);})" };
let result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/VoicePanelMicButton.tsx");

export function PTTButton(arg0) {
  let MicrophoneIcon;
  let _undefined;
  let accessibilityActions;
  let accessibilityProps;
  let c0;
  let closure_3;
  let closure_4;
  let color;
  let element;
  let endGesture;
  let intl;
  let intl2;
  let isActive;
  let items10;
  let items11;
  let mute;
  let onAccessibilityAction;
  let onPress;
  let onPress1;
  let props;
  let setActiveFromScreenReader;
  let startGesture;
  let tmp2Result;
  let tmp5;
  let wrapperSpecs;
  _require = undefined;
  let onPress2;
  let sharedValue;
  _slicedToArray = undefined;
  react = undefined;
  let callback1;
  let isScreenReaderEnabled;
  let closure_7;
  let closure_8;
  let callback3;
  ({ props, wrapperSpecs } = arg0);
  let obj = react;
  const tmp2 = onPress2;
  let tmp = closure_17();
  const channelId = react.useContext(onPress2(sharedValue[17])).channelId;
  const tmp4 = _slicedToArray(react.useState(false), 2);
  [tmp5, c0] = tmp4;
  react.useRef(null);
  const tmp6 = _require;
  let obj2 = require("get initialized");
  let items = [closure_8, closure_7, VoiceStateStore, callback3, PermissionStore, isScreenReaderEnabled, callback1, UserStore];
  let items1 = [channelId];
  const stateFromStoresObject = obj2.useStateFromStoresObject(items, () => {
    let muteStates;
    channel = channel.getChannel(channelId);
    if (null != channel) {
      const obj = { channel, AuthenticationStore, VoiceStateStore, MediaEngineStore, PermissionStore, ImpersonateStore };
      const obj2 = mute(voicePanelButtonStyles[14]);
      muteStates = obj2.getMuteStates(obj);
    } else {
      muteStates = { selfMute: false, suppress: false, mute: false };
    }
    const current = ref.current;
    let selfMute;
    if (current != null) {
      selfMute = current.selfMute;
    }
    let tmp11 = selfMute !== muteStates.selfMute;
    if (tmp11) {
      currentUser = currentUser.getCurrentUser();
      let isStaffResult;
      if (currentUser != null) {
        isStaffResult = currentUser.isStaff();
      }
      tmp11 = isStaffResult;
    }
    if (tmp11) {
      const current2 = tmp9.current;
      let selfMute1;
      info = info.info;
      if (current2 != null) {
        selfMute1 = current2.selfMute;
      }
      info("Self mute changed", selfMute1, ">", muteStates.selfMute);
    }
    ref.current = muteStates;
    const obj5 = mute(voicePanelButtonStyles[15]);
    return obj5.createMuteHandler(muteStates, null != awaitingRemoteSessionInfo.getAwaitingRemoteSessionInfo());
  }, items1);
  ({ mute, onPress } = stateFromStoresObject);
  let obj3 = require("get initialized");
  let items2 = [closure_8, closure_7, VoiceStateStore, callback3, PermissionStore, isScreenReaderEnabled];
  let items3 = [channelId];
  const stateFromStoresObject1 = obj3.useStateFromStoresObject(items2, () => {
    let deafStates;
    channel = channel.getChannel(channelId);
    if (null != channel) {
      const obj2 = channelId(sharedValue[16]);
      deafStates = obj2.getDeafStates(channel, VoiceStateStore, callback3, closure_7);
    } else {
      deafStates = { selfDeaf: false, deaf: false };
    }
    const obj3 = channelId(sharedValue[15]);
    return obj3.createDeafHandler(deafStates);
  }, items3);
  onPress2 = stateFromStoresObject1.onPress;
  if (!stateFromStoresObject1.deaf) {
    let tmp9;
    if (mute) {
      tmp9 = onPress;
    }
    onPress2 = tmp9;
  }
  const tmp6Result = tmp6(sharedValue[18]);
  sharedValue = tmp6Result.useSharedValue(false);
  const tmp11 = tmp2(tmp3[19])();
  _slicedToArray = tmp11;
  react = obj.useRef({ active: false, dragging: false });
  const items4 = [tmp11, sharedValue, onPress2];
  const items5 = [tmp11, sharedValue];
  const callback = obj.useCallback(() => {
    if (!closure_4.current.active) {
      if (onPress2 != null) {
        tmp2();
      }
      tmp.current.active = true;
      const obj = HapticUtils;
      const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
      const obj2 = MediaEngineActionCreators;
      obj2.setPushToTalkState(MediaEngineStore.getMediaEngine(), true);
      closure_3.lock();
      const result1 = sharedValue.set(true);
      _undefined(true);
    }
  }, items4);
  callback1 = obj.useCallback(() => {
    if (closure_4.current.active) {
      closure_4.current.active = false;
      closure_4.current.dragging = false;
      const obj = MediaEngineActionCreators;
      obj.setPushToTalkState(MediaEngineStore.getMediaEngine(), false);
      closure_3.unlock();
      const result = sharedValue.set(false);
      _undefined(false);
    }
  }, items5);
  const tmp14 = tmp2(sharedValue[22])(channelId, callback, callback1);
  isScreenReaderEnabled = tmp14.isScreenReaderEnabled;
  ({ accessibilityProps, isActive, setActiveFromScreenReader, startGesture, endGesture } = tmp14);
  ({ accessibilityActions, onAccessibilityAction } = tmp2(sharedValue[23])(isActive, setActiveFromScreenReader));
  const tmp15 = tmp2(sharedValue[23])(isActive, setActiveFromScreenReader);
  const tmp16 = tmp2(sharedValue[24])(startGesture);
  closure_7 = tmp16;
  const tmp17 = tmp2(sharedValue[24])(endGesture);
  closure_8 = tmp17;
  const items6 = [tmp17];
  const items7 = [tmp16];
  const callback2 = obj.useCallback(() => {
    if (!closure_4.current.dragging) {
      closure_8();
    }
  }, items6);
  callback3 = obj.useCallback(() => {
    if (!closure_4.current.dragging) {
      closure_4.current.dragging = true;
      closure_7();
    }
  }, items7);
  const items8 = [isScreenReaderEnabled, callback3, tmp17];
  const items9 = [callback1];
  const memo = obj.useMemo(() => {
    let tmp10;
    let tmp11;
    let tmp4;
    let tmp5;
    let tmp6;
    let tmp7;
    let tmp9;
    const BEGAN = LegacyBaseButton.State.BEGAN;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const enabledResult = PanResult.enabled(!isScreenReaderEnabled);
    const items = [closure_18, BEGAN, , ];
    const onTouchesMove = enabledResult.manualActivation(true).onTouchesMove;
    enabledResult.manualActivation(true);
    items[2] = _mod1714.scheduleOnRN;
    items[3] = callback3;
    let c0;
    let c1;
    let c2;
    [tmp4, tmp5, tmp6, tmp7] = items;
    class VoicePanelMicButtonTsx1 {
      constructor(arg0, arg1) {
        if (arg0.state === closure_0) {
          tmp = arg1;
          activateResult = arg1.activate();
          tmp3 = closure_1;
          tmp4 = closure_2;
          tmp5 = closure_1(closure_2);
        }
        return;
      }
    }
    const items1 = [tmp5, tmp6, tmp7];
    VoicePanelMicButtonTsx1.__closure = items1;
    VoicePanelMicButtonTsx1.__workletHash = 10618134868196;
    VoicePanelMicButtonTsx1.__initData = tmp4;
    const items2 = [closure_19, , ];
    const onFinalize = onTouchesMove(VoicePanelMicButtonTsx1).onFinalize;
    onTouchesMove(VoicePanelMicButtonTsx1);
    items2[1] = _mod1714.scheduleOnRN;
    items2[2] = closure_8;
    c0 = undefined;
    c1 = undefined;
    [tmp9, tmp10, tmp11] = items2;
    class VoicePanelMicButtonTsx2 {
      constructor() {
        tmp = closure_0(closure_1);
        return;
      }
    }
    const items3 = [tmp10, tmp11];
    VoicePanelMicButtonTsx2.__closure = items3;
    VoicePanelMicButtonTsx2.__workletHash = 7578402055533;
    VoicePanelMicButtonTsx2.__initData = tmp9;
    return onFinalize(VoicePanelMicButtonTsx2);
  }, items8);
  const effect = obj.useEffect(() => () => callback1(), items9);
  const tmp6Result2 = tmp6(sharedValue[27]);
  const voicePanelButtonStyles = tmp6Result2.useVoicePanelButtonStyles(wrapperSpecs);
  const obj4 = { gesture: memo, children: closure_13(tmp2Result, element) };
  const GestureDetector = tmp6(tmp3[25]).GestureDetector;
  element = { onPressIn: tmp16, onPressOut: callback2, onPress: onPress1, props, pressed: sharedValue, accessibilityLabel: intl.string(tmp6(tmp3[29]).t.Q8gkVL), accessibilityRole: null, accessibilityState: null, accessibilityActions, onAccessibilityAction, style: tmp5 ? voicePanelButtonStyles.iconBgSelected : voicePanelButtonStyles.iconBg, children: closure_13(MicrophoneIcon, { color, size: "lg" }) };
  onPress1 = undefined;
  const tmp23 = closure_15;
  const tmp24 = closure_14;
  tmp2Result = tmp2(sharedValue[28]);
  if (isScreenReaderEnabled) {
    onPress1 = accessibilityProps.onPress;
  }
  intl = tmp6(tmp3[29]).intl;
  ({ accessibilityRole: obj7.accessibilityRole, accessibilityState: obj7.accessibilityState } = accessibilityProps);
  MicrophoneIcon = tmp6(tmp3[30]).MicrophoneIcon;
  if (tmp5) {
    color = voicePanelButtonStyles.iconFillSelected.color;
  } else {
    color = voicePanelButtonStyles.iconFill.color;
  }
  const obj5 = { children: items10 };
  items10 = [closure_13(GestureDetector, obj4), ];
  const obj6 = { style: items11, variant: "footnote/medium", children: intl2.string(tmp6(sharedValue[29]).t.Q8gkVL) };
  items11 = [tmp.text, voicePanelButtonStyles.iconFill];
  const Text = tmp6(tmp3[31]).Text;
  intl2 = tmp6(tmp3[29]).intl;
  items10[1] = closure_13(Text, obj6);
  return tmp23(tmp24, obj5);
}
export function MicButton(arg0) {
  let awaitingRemoteSessionInfo;
  let props;
  let stringResult;
  let wrapperSpecs;
  let mute;
  let dominantMuteState;
  let voicePanelButtonStyles;
  ({ props, wrapperSpecs } = arg0);
  const channelId = react.useContext(dominantMuteState(voicePanelButtonStyles[17])).channelId;
  let closure_1 = react.useRef(null);
  let obj = mute(voicePanelButtonStyles[13]);
  const items = [ChannelStore, AuthenticationStore, VoiceStateStore, MediaEngineStore, PermissionStore, ImpersonateStore, GameConsoleStore, UserStore];
  const items1 = [channelId];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let muteStates;
    channel = channel.getChannel(channelId);
    if (null != channel) {
      const obj = { channel, AuthenticationStore, VoiceStateStore, MediaEngineStore, PermissionStore, ImpersonateStore };
      const obj2 = mute(voicePanelButtonStyles[14]);
      muteStates = obj2.getMuteStates(obj);
    } else {
      muteStates = { selfMute: false, suppress: false, mute: false };
    }
    const current = ref.current;
    let selfMute;
    if (current != null) {
      selfMute = current.selfMute;
    }
    let tmp11 = selfMute !== muteStates.selfMute;
    if (tmp11) {
      currentUser = currentUser.getCurrentUser();
      let isStaffResult;
      if (currentUser != null) {
        isStaffResult = currentUser.isStaff();
      }
      tmp11 = isStaffResult;
    }
    if (tmp11) {
      const current2 = tmp9.current;
      let selfMute1;
      info = info.info;
      if (current2 != null) {
        selfMute1 = current2.selfMute;
      }
      info("Self mute changed", selfMute1, ">", muteStates.selfMute);
    }
    ref.current = muteStates;
    const obj5 = mute(voicePanelButtonStyles[15]);
    return obj5.createMuteHandler(muteStates, null != awaitingRemoteSessionInfo.getAwaitingRemoteSessionInfo());
  }, items1);
  mute = stateFromStoresObject.mute;
  dominantMuteState = stateFromStoresObject.dominantMuteState;
  const onPress = stateFromStoresObject.onPress;
  let obj2 = mute(voicePanelButtonStyles[27]);
  voicePanelButtonStyles = obj2.useVoicePanelButtonStyles(wrapperSpecs);
  const items2 = [voicePanelButtonStyles, mute, dominantMuteState];
  const memo = react.useMemo(() => {
    let tmp3Result;
    if (dominantMuteState === VoiceActionUtils.DominantMuteState.SERVER_MUTE) {
      const obj2 = { color: voicePanelButtonStyles.iconFillRed.color };
      tmp3Result = map1(tmp(9401).MicrophoneDenyIcon, obj2);
    } else {
      let color;
      const VoicePanelRiveMicButton = tmp(14776).VoicePanelRiveMicButton;
      const tmp3 = map1;
      if (mute) {
        color = tmp5.iconFillRed.color;
      } else {
        color = tmp5.iconFill.color;
      }
      const obj = { color, muted: mute };
      tmp3Result = tmp3(VoicePanelRiveMicButton, obj);
    }
    return tmp3Result;
  }, items2);
  const element = { props, onPress, accessibilityLabel: stringResult, style: mute ? voicePanelButtonStyles.iconBgVoiceMuted : voicePanelButtonStyles.iconBg, children: memo };
  const tmp5 = dominantMuteState(voicePanelButtonStyles[28]);
  const intl = mute(voicePanelButtonStyles[29]).intl;
  const string = intl.string;
  const t = mute(voicePanelButtonStyles[29]).t;
  const tmp4 = closure_13;
  if (mute) {
    stringResult = string(t.YqAjXy);
  } else {
    stringResult = string(t.w4m945);
  }
  return tmp4(tmp5, element);
}
