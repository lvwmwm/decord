// Module ID: 20548
// Function ID: 20549
// Name: CallTransferRemoteControls
// Dependencies: [19, 17, 502, 5590, 12144, 1071, 12117, 12141, 21, 5398, 575, 7024, 14886, 19225, 14852, 19226, 504, 19260, 1114, 3651, 12116, 1662, 9113, 19266, 19248, 19246, 19251, 5924, 9520, 9522, 13138, 9501, 5833, 5836, 9516, 9518, 13974, 5939, 13973, 12292, 5231, 19283, 19281, 12143, 5834, 6116, 13972, 6940, 1109, 19230, 6125, 9314, 2]
// Exports: CallTransferRemoteControls

// Module 20548 (CallTransferRemoteControls)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl9 from "intl" /* 1114 */;
import _modDef3651 from "module_3651" /* 3651 */;
import UserSettingsProtoActionCreators from "UserSettingsProtoActionCreators" /* 5231 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5833 */;
import HapticUtils from "HapticUtils" /* 5836 */;
import Card_Card from "Card/Card" /* 7024 */;
import CallsUtils from "CallsUtils" /* 9501 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12117 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 12292 */;
import CallTransferActionCreators from "CallTransferActionCreators" /* 19266 */;
import useSoundboardConfig from "useSoundboardConfig" /* 19281 */;
import soundboard_SoundboardActionCreators from "soundboard/SoundboardActionCreators" /* 19283 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import VoiceStateStore from "VoiceStateStore" /* 5590 */;
import CallTransferStore from "CallTransferStore" /* 12144 */;
import VoicePanelDockConstants from "VoicePanelDockConstants" /* 12141 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let DOCK_GAP;
let DOCK_PADDING_TOP;
let DOCK_ROW_HEIGHT;
let DOCK_TILE_SIZE;
let c10;
let obj2;
let unpackModuleId;
function ToggleKey(pressed) {
  let IconComponent;
  let hint;
  let label;
  let obj2;
  let onPress;
  pressed = pressed.pressed;
  ({ label, hint, IconComponent, onPress } = pressed);
  const obj = { variant: "control-secondary", border: "control-secondary", padding: "none", radius: 12, style: closure_12().toggleKey, accessibilityRole: "togglebutton", accessibilityLabel: label, accessibilityHint: hint, accessibilityState: { checked: pressed }, onPress, children: authStore(IconComponent, obj2) };
  const Card = Card_Card.Card;
  const colors = nativeDefault.colors;
  obj2 = { size: "md", color: pressed ? colors.ICON_VOICE_MUTED : colors.ICON_DEFAULT };
  return authStore(Card, obj);
}
let View = react_native.View;
const ComponentActions = Constants.ComponentActions;
const VoicePanelModes = VoicePanelConstants.VoicePanelModes;
({ DOCK_TILE_SIZE, DOCK_GAP, DOCK_PADDING_TOP, DOCK_ROW_HEIGHT } = VoicePanelDockConstants);
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let obj = { drawer: obj2, dockRow: { flexDirection: "row", alignItems: "center", gap: DOCK_GAP, height: DOCK_ROW_HEIGHT }, tile: { width: DOCK_TILE_SIZE, height: DOCK_TILE_SIZE, alignItems: "center", justifyContent: "center" }, identity: { flexGrow: 1, flexShrink: 1, justifyContent: "center" }, toggleKey: { flexGrow: 1, flexBasis: 0, height: 72, alignItems: "center", justifyContent: "center" } };
obj2 = { paddingTop: DOCK_PADDING_TOP, paddingBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
let closure_12 = createStyles.createStyles(obj);
let closure_14 = { code: "(function CallTransferRemoteControlsTsx1(){let[safeArea,dockRowInset]=this.__closure;const{left:left,right:right}=safeArea.get();return{paddingLeft:left+dockRowInset.get(),paddingRight:right+dockRowInset.get()};})" };
let closure_15 = { code: "(function CallTransferRemoteControlsTsx2(){let[safeArea,isRemoteDrawerShown,dockSheetWidth,dockRowInset]=this.__closure;const{left:left,right:right}=safeArea.get();return{opacity:isRemoteDrawerShown.get()?1:0,width:dockSheetWidth.get()-left-right-2*dockRowInset.get()};})" };
let result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferRemoteControls.tsx");

export function CallTransferRemoteControls(channel) {
  let HeadphonesIcon;
  let MicrophoneSlashIcon;
  let TransferStatusText;
  let _undefined;
  let c9;
  let closure_2;
  let dockRowInset;
  let dockSheetWidth;
  let intl2;
  let intl3;
  let intl4;
  let intl6;
  let intl7;
  let intl8;
  let isRemoteDrawerShown;
  let items10;
  let items11;
  let items12;
  let items13;
  let items7;
  let items8;
  let items9;
  let obj10;
  let safeArea;
  let stringResult;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp2Result8;
  let tmp30;
  let tmp32;
  channel = channel.channel;
  let sessionId = channel.sessionId;
  let flag2;
  let flag3;
  let flag4;
  let flag5;
  let name;
  c9 = undefined;
  let closure_10;
  let tmp = closure_12();
  let tmp2 = channel;
  let obj = channel(14886);
  const canChannelUseSoundboard = obj.useCanChannelUseSoundboard(channel);
  let obj2 = channel(19225);
  const canInviteMembers = obj2.useCanInviteMembers(channel.id);
  let tmp6 = sessionId;
  const tmp7 = sessionId(14852)(channel);
  let obj3 = channel(19226);
  dependencyMap = obj3.useInviteMembersCallback(channel.id);
  let obj4 = channel(504);
  const items = [flag3, flag4];
  const items1 = [sessionId];
  const stateFromStores = obj4.useStateFromStores(items, () => VoiceStateStore.getVoiceStateForSession(AuthenticationStore.getId(), sessionId), items1);
  let flag;
  if (stateFromStores != null) {
    flag = stateFromStores.selfDeaf;
  }
  if (flag == null) {
    flag = false;
  }
  let tmp9 = flag;
  if (!tmp9) {
    flag2 = undefined;
    if (stateFromStores != null) {
      flag2 = stateFromStores.selfMute;
    }
    if (flag2 == null) {
      flag2 = false;
    }
    tmp9 = flag2;
  }
  flag2 = tmp9;
  flag3 = undefined;
  if (stateFromStores != null) {
    flag3 = stateFromStores.mute;
  }
  if (flag3 == null) {
    flag3 = false;
  }
  flag4 = undefined;
  if (stateFromStores != null) {
    flag4 = stateFromStores.deaf;
  }
  if (flag4 == null) {
    flag4 = false;
  }
  flag5 = undefined;
  if (stateFromStores != null) {
    flag5 = stateFromStores.suppress;
  }
  if (flag5 == null) {
    flag5 = false;
  }
  const tmp2Result = tmp2(19260);
  const transferDevice = tmp2Result.useTransferDevice(sessionId);
  name = transferDevice.name;
  const glyph = transferDevice.glyph;
  let intl = tmp2(1114).intl;
  const formatToPlainStringResult = intl.formatToPlainString(tmp6(3651).uWHJZf, { deviceName: name });
  let obj6 = flag;
  const context = flag.useContext(tmp6(12116));
  ({ setMode: c9, safeArea, dockRowInset, isRemoteDrawerShown, dockSheetWidth } = context);
  const items2 = [closure_14, safeArea, dockRowInset];
  let c0;
  let c1;
  [tmp14, tmp15, tmp16] = items2;
  const tmp2Result5 = tmp2(1662);
  class CallTransferRemoteControlsTsx1 {
    constructor() {
      let left;
      let right;
      const value = _undefined.get();
      const obj = { paddingLeft: left + _undefined2.get(), paddingRight: right + _undefined2.get() };
      ({ left, right } = value);
      return obj;
    }
  }
  const items3 = [tmp15, tmp16];
  CallTransferRemoteControlsTsx1.__closure = items3;
  CallTransferRemoteControlsTsx1.__workletHash = 11492732023771;
  CallTransferRemoteControlsTsx1.__initData = tmp14;
  const animatedStyle = tmp2Result5.useAnimatedStyle(CallTransferRemoteControlsTsx1);
  const items4 = [closure_15, safeArea, isRemoteDrawerShown, dockSheetWidth, dockRowInset];
  c0 = undefined;
  c1 = undefined;
  let c2;
  let c3;
  [tmp18, tmp19, tmp20, tmp21, tmp22] = items4;
  const tmp2Result6 = tmp2(1662);
  class CallTransferRemoteControlsTsx2 {
    constructor() {
      let diff;
      let left;
      let right;
      const value = _undefined.get();
      ({ left, right } = value);
      let num = 0;
      if (_undefined2.get()) {
        num = 1;
      }
      const obj = { opacity: num, width: diff - 2 * _undefined4.get() };
      diff = _undefined3.get() - left - right;
      return obj;
    }
  }
  const items5 = [tmp19, tmp20, tmp21, tmp22];
  CallTransferRemoteControlsTsx2.__closure = items5;
  CallTransferRemoteControlsTsx2.__workletHash = 14813752744504;
  CallTransferRemoteControlsTsx2.__initData = tmp18;
  const animatedStyle1 = tmp2Result6.useAnimatedStyle(CallTransferRemoteControlsTsx2);
  const tmp24 = tmp6(9113)(isRemoteDrawerShown);
  closure_10 = tmp24;
  const items6 = [tmp24, sessionId];
  const effect = obj6.useEffect(() => {
    const tmp = closure_10;
    if (tmp) {
      const obj = CallTransferActionCreators;
      const result = obj.queryRemoteDeviceInfo(sessionId);
    }
  }, items6);
  const tmp2Result7 = tmp2(1662);
  const sharedValue = tmp2Result7.useSharedValue(1);
  let obj5 = { style: items7, children: items10 };
  items7 = [tmp.drawer, animatedStyle];
  View = tmp6(1662).View;
  const obj7 = { style: items8, children: items9 };
  items8 = [tmp.dockRow, animatedStyle1];
  const obj8 = { style: tmp.tile, children: closure_10(tmp2(19248).DockChannelIcon, { streaming: false }) };
  const View2 = tmp6(1662).View;
  items9 = [closure_10(flag2, obj8), , ];
  const obj9 = { style: tmp.identity, children: closure_10(TransferStatusText, obj10) };
  obj10 = { status: tmp2Result8.getHeldCallStatus(name, glyph) };
  TransferStatusText = tmp2(19246).TransferStatusText;
  tmp2Result8 = tmp2(19251);
  items9[1] = closure_10(flag2, obj9);
  const obj11 = { channelId: channel.id, sessionId };
  items9[2] = closure_10(tmp2(19251).CallTransferButton, obj11);
  items10 = [closure_11(View2, obj7), ];
  const obj12 = { spacing: tmp6(575).space.PX_8, children: items12 };
  const Stack = tmp2(5924).Stack;
  const obj13 = { direction: "horizontal", spacing: tmp6(575).space.PX_8, children: items11 };
  const Stack2 = tmp2(5924).Stack;
  const obj14 = {
    label: intl2.string(tmp2(1114).t.w4m945),
    hint: formatToPlainStringResult,
    pressed: tmp9 || flag3 || flag5,
    IconComponent: MicrophoneSlashIcon,
    onPress: function toggleMute() {
      let intl;
      let intl2;
      let obj2;
      let showServerMuteAlertResult;
      const tmp = flag3;
      if (tmp) {
        const obj6 = CallsUtils;
        showServerMuteAlertResult = obj6.showServerMuteAlert();
      } else {
        const tmp2 = flag5;
        if (tmp2) {
          const obj5 = CallsUtils;
          showServerMuteAlertResult = obj5.showSuppressedAlert();
        } else {
          const tmp4 = sessionId;
          if (CallTransferStore.isMicUnavailable(sessionId)) {
            const tmp5 = flag2;
            if (tmp5) {
              const tmp6 = flag;
              if (!tmp6) {
                const obj = { title: intl.string(_modDef3651["V0Q/qS"]), body: intl2.formatToPlainString(_modDef3651.SW6Qfb, obj2), hideActionSheet: false };
                const show = actions_AlertActionCreatorsDefault.show;
                actions_AlertActionCreatorsDefault;
                intl = intl9.intl;
                intl2 = intl9.intl;
                obj2 = { deviceName: name };
                showServerMuteAlertResult = show(obj);
              }
            }
          }
          const triggerHapticFeedback = HapticUtils.triggerHapticFeedback;
          HapticUtils;
          const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
          const result = triggerHapticFeedback(flag2 ? HapticFeedbackTypes.TOGGLE_ON : HapticFeedbackTypes.TOGGLE_OFF);
          const obj4 = { selfMute: !flag2, selfDeaf: false };
          const obj3 = CallTransferActionCreators;
          obj3.setRemoteVoiceState(tmp4, obj4);
        }
      }
      return showServerMuteAlertResult;
    }
  };
  intl2 = tmp2(1114).intl;
  if (flag3) {
    MicrophoneSlashIcon = tmp2(9520).MicrophoneDenyIcon;
  } else {
    if (!tmp9) {
      if (!flag5) {
        MicrophoneSlashIcon = tmp2(13138).MicrophoneIcon;
      }
    }
    MicrophoneSlashIcon = tmp2(9522).MicrophoneSlashIcon;
  }
  items11 = [tmp28(tmp29, obj14), ];
  const obj15 = {
    label: intl3.string(tmp2(1114).t.wjcRFX),
    hint: formatToPlainStringResult,
    pressed: flag || flag4,
    IconComponent: HeadphonesIcon,
    onPress: function toggleDeafen() {
      if (flag4) {
        const tmpResult = CallsUtils;
        return tmpResult.showServerDeafenAlert();
      } else {
        const triggerHapticFeedback = HapticUtils.triggerHapticFeedback;
        HapticUtils;
        const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
        const result = triggerHapticFeedback(flag ? HapticFeedbackTypes.TOGGLE_ON : HapticFeedbackTypes.TOGGLE_OFF);
        const obj2 = { selfMute: flag2, selfDeaf: !flag };
        const obj = CallTransferActionCreators;
        obj.setRemoteVoiceState(sessionId, obj2);
      }
    }
  };
  intl3 = tmp2(1114).intl;
  if (flag4) {
    HeadphonesIcon = tmp2(9516).HeadphonesDenyIcon;
  } else if (flag) {
    HeadphonesIcon = tmp2(9518).HeadphonesSlashIcon;
  } else {
    HeadphonesIcon = tmp2(13974).HeadphonesIcon;
  }
  items11[1] = closure_10(ToggleKey, obj15);
  items12 = [closure_11(Stack2, obj13), ];
  const obj16 = { direction: "horizontal", spacing: tmp6(575).space.PX_8, children: items13 };
  const Stack3 = tmp2(5924).Stack;
  const obj17 = {
    grow: true,
    variant: "secondary",
    text: intl4.string(tmp2(1114).t.ABjMWI),
    collapseText: sharedValue,
    icon: tmp6(13973),
    disabled: tmp30,
    accessibilityHint: stringResult,
    onPress: function openSoundboard() {
      let deviceName;
      let id;
      const tmp = _undefined(VoicePanelModes.PIP);
      let obj = SoundboardActionCreators;
      let result = obj.maybeFetchSoundboardSounds();
      const FrecencyUserSettingsActionCreators = UserSettingsProtoActionCreators.FrecencyUserSettingsActionCreators;
      const ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
      let obj2 = soundboard_SoundboardActionCreators;
      let obj3 = {
        channel,
        analyticsSource: useSoundboardConfig.SoundboardButtonLocation.VOICE_PANEL_DOCK,
        startExpanded: false,
        onPressSound(arg0) {
          let intl;
          let obj4;
          const obj = channel(closure_2[43]);
          const dockedCall = obj.getDockedCall(id.id);
          sessionId = undefined;
          if (dockedCall != null) {
            sessionId = dockedCall.sessionId;
          }
          if (sessionId === closure_1_1) {
            const tmpResult = channel(closure_2[33]);
            const result = tmpResult.triggerHapticFeedback(tmp(tmp2[33]).HapticFeedbackTypes.IMPACT_LIGHT);
            const tmpResult2 = channel(closure_2[23]);
            const result1 = tmpResult2.playRemoteSoundboardSound(tmp5, arg0);
            const obj3 = { text: intl.formatToPlainString(sessionId(closure_2[19]).byMXNS, obj4), icon: channel(closure_2[46]).SoundboardIcon };
            const open = sessionId(closure_2[45]).open;
            sessionId(closure_2[45]);
            intl = tmp(tmp2[18]).intl;
            obj4 = { deviceName };
            open("CALL_TRANSFER_SOUNDBOARD_SENT", obj3);
          } else {
            const obj2 = sessionId(closure_2[44]);
            obj2.hideActionSheet();
          }
        }
      };
      let result1 = obj2.openSoundboardSoundPickerActionSheet(obj3);
    }
  };
  const Button = tmp2(5939).Button;
  intl4 = tmp2(1114).intl;
  tmp30 = !canChannelUseSoundboard;
  if (canChannelUseSoundboard) {
    tmp30 = tmp10;
  }
  if (!tmp30) {
    tmp30 = flag3;
  }
  if (!tmp30) {
    tmp30 = flag5;
  }
  stringResult = formatToPlainStringResult;
  if (flag || flag4) {
    const intl5 = tmp2(1114).intl;
    stringResult = intl5.string(tmp2(1114).t.X1lQli);
  }
  items13 = [tmp28(Button, obj17), , , ];
  const obj18 = {
    grow: true,
    variant: "secondary",
    text: intl6.string(tmp2(1114).t["5KxXrK"]),
    collapseText: sharedValue,
    icon: tmp6(6940),
    onPress: function openChat() {
      const ComponentDispatch = channel(closure_2[48]).ComponentDispatch;
      const obj = { source: channel(closure_2[49]).VoicePanelTabAnalyticsSources.REMOTE_CONTROLS };
      ComponentDispatch.dispatch(name.VOICE_PANEL_OPEN_CHAT_TAB, obj);
    }
  };
  const Button2 = tmp2(5939).Button;
  intl6 = tmp2(1114).intl;
  items13[1] = closure_10(Button2, obj18);
  const obj19 = {
    grow: true,
    variant: "secondary",
    text: intl7.string(tmp2(1114).t["EE+P0H"]),
    collapseText: sharedValue,
    icon: tmp6(6125),
    disabled: tmp32,
    onPress: function inviteMembers() {
      _undefined(VoicePanelModes.PIP);
      closure_2();
    }
  };
  const Button3 = tmp2(5939).Button;
  intl7 = tmp2(1114).intl;
  tmp32 = !canInviteMembers;
  if (canInviteMembers) {
    tmp32 = tmp7;
  }
  items13[2] = closure_10(Button3, obj19);
  const obj20 = {
    grow: true,
    variant: "destructive",
    text: intl8.string(tmp2(1114).t["6vrfgt"]),
    collapseText: sharedValue,
    icon: tmp6(9314),
    accessibilityHint: formatToPlainStringResult,
    onPress: function disconnect() {
      _undefined(VoicePanelModes.PIP);
      const obj = CallTransferActionCreators;
      obj.disconnectRemoteCall(sessionId);
    }
  };
  const Button4 = tmp2(5939).Button;
  intl8 = tmp2(1114).intl;
  items13[3] = closure_10(Button4, obj20);
  items12[1] = closure_11(Stack3, obj16);
  items10[1] = closure_11(Stack, obj12);
  return closure_11(View, obj5);
}
