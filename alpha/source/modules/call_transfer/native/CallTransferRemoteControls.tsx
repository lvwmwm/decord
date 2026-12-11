// Module ID: 18801
// Function ID: 18802
// Name: CallTransferRemoteControls
// Dependencies: [19, 17, 502, 5091, 5447, 15619, 1071, 21, 5242, 575, 11699, 504, 18750, 14434, 18751, 1113, 5961, 9317, 13538, 5673, 18793, 6795, 1108, 18755, 14467, 13536, 18802, 18823, 9112, 18775, 18787, 9300, 10045, 8100, 3535, 9319, 9321, 12648, 10046, 2]
// Exports: CallTransferRemoteControls

// Module 18801 (CallTransferRemoteControls)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import HapticUtils from "HapticUtils" /* 5673 */;
import CallsUtils from "CallsUtils" /* 9300 */;
import ContextMenuConstants from "ContextMenuConstants" /* 10046 */;
import useDockBoxShadowDefault from "useDockBoxShadow" /* 18775 */;
import CallTransferActionCreators from "CallTransferActionCreators" /* 18793 */;
import react_mod from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import VoiceStateStore from "VoiceStateStore" /* 5447 */;
import CallTransferStore from "CallTransferStore" /* 15619 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let dependencyMap;

let obj2;
let tmp;
const useIsVoiceChannelFullDefault = tmp(14434);
function CallTransferRemoteMuteButton(arg0) {
  let boxShadow;
  let button;
  let channel;
  let onExpand;
  let selfDeaf;
  let serverMute;
  let sessionId;
  ({ channel, sessionId } = arg0);
  ({ onExpand, onContextMenuOpen: importDefault } = arg0);
  serverMute = undefined;
  let name;
  function handlePress() {
    if (serverMute) {
      const tmpResult = CallsUtils;
      tmpResult.showServerMuteAlert();
    } else {
      const triggerHapticFeedback = HapticUtils.triggerHapticFeedback;
      HapticUtils;
      const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
      const result = triggerHapticFeedback(selfMute ? HapticFeedbackTypes.TOGGLE_ON : HapticFeedbackTypes.TOGGLE_OFF);
      const obj2 = { selfMute: !selfMute, selfDeaf: false };
      const obj = CallTransferActionCreators;
      obj.setRemoteVoiceState(sessionId, obj2);
    }
  }
  dependencyMap = closure_11();
  let tmp = importDefault;
  let tmp4 = sessionId;
  let tmp3 = useDockBoxShadowDefault;
  react = tmp3(sessionId(575).Shadow.SHADOW_LOW);
  let obj = sessionId(504);
  let items = [serverMute, name];
  let items1 = [sessionId];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let flag3;
    const voiceStateForSession = name.getVoiceStateForSession(serverMute.getId(), sessionId);
    let flag;
    if (voiceStateForSession != null) {
      flag = voiceStateForSession.selfDeaf;
    }
    if (flag == null) {
      flag = false;
    }
    const obj = { selfDeaf: flag, selfMute: flag, serverMute: flag3 };
    if (!flag) {
      let flag2;
      if (voiceStateForSession != null) {
        flag2 = voiceStateForSession.selfMute;
      }
      if (flag2 == null) {
        flag2 = false;
      }
      flag = flag2;
    }
    flag3 = undefined;
    if (voiceStateForSession != null) {
      flag3 = voiceStateForSession.mute;
    }
    if (flag3 == null) {
      flag3 = false;
    }
    return obj;
  }, items1);
  const selfMute = stateFromStoresObject.selfMute;
  ({ selfDeaf, serverMute } = stateFromStoresObject);
  let checked = selfMute || serverMute;
  const tmp4Result = tmp4(18787);
  name = tmp4Result.useTransferDevice(sessionId).name;
  const id = channel.id;
  const tmp4Result3 = tmp4(18750);
  const canInviteMembers = tmp4Result3.useCanInviteMembers(id);
  let tmp7 = useIsVoiceChannelFullDefault(channel);
  checked = tmp7;
  const tmp4Result4 = tmp4(18751);
  const inviteMembersCallback = tmp4Result4.useInviteMembersCallback(id);
  let items2 = [canInviteMembers, channel, onExpand, tmp7, inviteMembersCallback, selfDeaf, selfMute, sessionId];
  const memo = react.useMemo(() => {
    let HeadphonesIcon;
    let intl;
    let intl3;
    let intl4;
    let intl6;
    let stringResult;
    let stringResult1;
    let tmp = canInviteMembers;
    if (tmp) {
      tmp = !closure_6;
    }
    const items = [];
    if (tmp) {
      let obj = { label: intl.string(sessionId(selfMute[15]).t["EE+P0H"]), IconComponent: sessionId(selfMute[16]).UserPlusIcon, action: inviteMembersCallback };
      let tmp4 = selfMute;
      const push = items.push;
      intl = sessionId(selfMute[15]).intl;
      let tmp7 = sessionId;
      push(obj);
    }
    const intl2 = sessionId(selfMute[15]).intl;
    const string = intl2.string;
    const t = sessionId(selfMute[15]).t;
    if (selfDeaf) {
      stringResult = string(t["2US872"]);
    } else {
      stringResult = string(t.wjcRFX);
    }
    let obj2 = {
      label: stringResult,
      IconComponent: HeadphonesIcon,
      action() {
        let obj;
        const triggerHapticFeedback = channel(selfMute[19]).triggerHapticFeedback;
        channel(selfMute[19]);
        const HapticFeedbackTypes = channel(selfMute[19]).HapticFeedbackTypes;
        const result = triggerHapticFeedback(selfDeaf ? HapticFeedbackTypes.TOGGLE_ON : HapticFeedbackTypes.TOGGLE_OFF);
        const setRemoteVoiceState = channel(selfMute[20]).setRemoteVoiceState;
        channel(selfMute[20]);
        const tmp4 = selfDeaf;
        const tmp7 = sessionId;
        if (tmp4) {
          obj = { selfMute: false, selfDeaf: false };
        } else {
          obj = { selfMute, selfDeaf: true };
        }
        setRemoteVoiceState(tmp7, obj);
      }
    };
    if (selfDeaf) {
      HeadphonesIcon = tmp13(tmp14[17]).HeadphonesSlashIcon;
    } else {
      HeadphonesIcon = tmp13(tmp14[18]).HeadphonesIcon;
    }
    const items1 = [obj2, ];
    const obj3 = {
      label: intl3.string(sessionId(selfMute[15]).t["5KxXrK"]),
      IconComponent: sessionId(selfMute[21]).ChatIcon,
      action() {
        onExpand();
        const ComponentDispatch = channel(selfMute[22]).ComponentDispatch;
        const obj = { source: channel(selfMute[23]).VoicePanelTabAnalyticsSources.DOCK_CONTEXT_MENU };
        ComponentDispatch.dispatch(constants.VOICE_PANEL_OPEN_CHAT_TAB, obj);
      }
    };
    intl3 = sessionId(selfMute[15]).intl;
    items1[1] = obj3;
    if (require("canChannelUseSoundboard")(channel)) {
      const push2 = items1.push;
      const obj4 = {
        label: intl4.string(sessionId(selfMute[15]).t.ABjMWI),
        subLabel: stringResult1,
        IconComponent: sessionId(selfMute[25]).SoundboardIcon,
        disabled: selfDeaf,
        action() {
            const obj = channel(selfMute[26]);
            const obj2 = { channel, analyticsSource: channel(selfMute[27]).SoundboardButtonLocation.VOICE_PANEL_DOCK, startExpanded: false };
            return obj.showSoundboardSoundPickerActionSheet(obj2);
          }
      };
      intl4 = sessionId(selfMute[15]).intl;
      stringResult1 = undefined;
      if (selfDeaf) {
        const intl5 = sessionId(selfMute[15]).intl;
        stringResult1 = intl5.string(sessionId(selfMute[15]).t.X1lQli);
      }
      push2(obj4);
    }
    const items2 = [items, items1, ];
    const obj5 = {
      label: intl6.string(sessionId(selfMute[15]).t["6vrfgt"]),
      IconComponent: sessionId(selfMute[28]).PhoneHangUpIcon,
      variant: "destructive",
      action() {
        const obj = channel(selfMute[20]);
        return obj.disconnectRemoteCall(sessionId);
      }
    };
    intl6 = sessionId(selfMute[15]).intl;
    const items3 = [obj5];
    items2[2] = items3;
    return items2.filter((item) => item.length > 0);
  }, items2);
  return jsx(tmp4(10045).ContextMenu, {
    items: memo,
    triggerOnLongPress: true,
    disableGesture: true,
    align: "above",
    children(onLongPress) {
      let accessibilityActions;
      let intl2;
      let obj4;
      let onAccessibilityAction;
      let stringResult;
      let tmp7Result;
      onLongPress = onLongPress.onLongPress;
      const items = [button.button, ];
      const obj2 = { boxShadow };
      items[1] = obj2;
      const tmp3 = sessionId;
      ({ accessibilityActions, onAccessibilityAction } = onLongPress);
      const IconButton = sessionId(button[33]).IconButton;
      const intl = sessionId(button[15]).intl;
      const string = intl.string;
      const t = sessionId(button[15]).t;
      if (checked) {
        stringResult = string(t.YqAjXy);
      } else {
        stringResult = string(t.w4m945);
      }
      ({
        accessibilityLabel: stringResult,
        accessibilityHint: intl2.formatToPlainString(require("module_3535").KFXuiR, obj4),
        accessibilityRole: "togglebutton",
        accessibilityState: { checked },
        accessibilityActions,
        onAccessibilityAction,
        variant: "secondary",
        size: "sm",
        icon: tmp7Result,
        onPress: handlePress,
        onLongPress(arg0) {
          const obj = HapticUtils;
          const result = obj.triggerHapticFeedback(ContextMenuConstants.CONTEXT_MENU_OPEN_HAPTIC);
          importDefault();
          if (onLongPress != null) {
            tmp3(arg0);
          }
        }
      });
      intl2 = tmp3(tmp4[15]).intl;
      obj4 = { deviceName: name };
      const tmp8 = serverMute;
      if (tmp8) {
        const obj5 = { size: "sm", color: require("native").colors.ICON_FEEDBACK_CRITICAL };
        const MicrophoneDenyIcon = tmp3(tmp4[35]).MicrophoneDenyIcon;
        tmp7Result = tmp(MicrophoneDenyIcon, obj5);
      } else {
        const tmp9 = selfMute;
        if (tmp9) {
          const obj6 = { size: "sm", color: require("native").colors.ICON_FEEDBACK_CRITICAL };
          const MicrophoneSlashIcon = tmp3(tmp4[36]).MicrophoneSlashIcon;
          tmp7Result = tmp(MicrophoneSlashIcon, obj6);
        } else {
          tmp7Result = tmp7(tmp4[37]);
        }
      }
      return <tmp2 ref={arg0.ref} style={items} collapsable={false}>{null}</tmp2>;
    }
  });
}
let react = react_mod;
const View = react_native.View;
const ComponentActions = Constants.ComponentActions;
const jsx = Fragment.jsx;
let obj = { button: obj2 };
obj2 = { borderRadius: nativeDefault.modules.button.BORDER_RADIUS };
let closure_11 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferRemoteControls.tsx");

export function CallTransferRemoteControls(channelId) {
  let onContextMenuOpen;
  let onExpand;
  channelId = channelId.channelId;
  const sessionId = channelId.sessionId;
  ({ onExpand, onContextMenuOpen } = channelId);
  const CallTransferExperiment = channelId(11699).CallTransferExperiment;
  let remoteControls = CallTransferExperiment.useConfig({ location: "CallTransferRemoteControls" }, channelId(11699).NO_EXPOSURE).remoteControls;
  const items = [CallTransferStore];
  const items1 = [sessionId];
  const obj = channelId(504);
  const tmp = channelId;
  if (remoteControls) {
    remoteControls = obj.useStateFromStores(items, () => CallTransferStore.supportsRemoteControls(sessionId), items1);
  }
  const items2 = [ChannelStore];
  const items3 = [channelId];
  const tmpResult = tmp(504);
  const stateFromStores = tmpResult.useStateFromStores(items2, () => ChannelStore.getChannel(channelId), items3);
  let tmp4 = null;
  if (remoteControls) {
    tmp4 = null;
    if (null != stateFromStores) {
      tmp4 = <CallTransferRemoteMuteButton channel={stateFromStores} sessionId={sessionId} onExpand={onExpand} onContextMenuOpen={onContextMenuOpen} />;
    }
  }
  return tmp4;
}
