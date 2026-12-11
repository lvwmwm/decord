// Module ID: 18778
// Function ID: 18779
// Name: CallTransferDock
// Dependencies: [32, 19, 17, 8000, 5451, 11695, 21, 18779, 18781, 18783, 18785, 5242, 575, 504, 11697, 11699, 18787, 1113, 3535, 5251, 18775, 18791, 8100, 18786, 5673, 2]
// Exports: CallTransferAnnouncer, CallTransferButton, TransferTile, useCallTransferPanel

// Module 18778 (CallTransferDock)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef3535 from "module_3535" /* 3535 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5251 */;
import HapticUtils from "HapticUtils" /* 5673 */;
import useDockBoxShadowDefault from "useDockBoxShadow" /* 18775 */;
import ExperimentalBrowserTransferIcon from "ExperimentalBrowserTransferIcon" /* 18779 */;
import ExperimentalScreenTransferIcon from "ExperimentalScreenTransferIcon" /* 18781 */;
import ExperimentalLaptopTransferIcon from "ExperimentalLaptopTransferIcon" /* 18783 */;
import ExperimentalMobilePhoneTransferIcon from "ExperimentalMobilePhoneTransferIcon" /* 18785 */;
import AssetRegistryDefault from "AssetRegistry" /* 18786 */;
import useGuardedVoiceJoinDefault from "useGuardedVoiceJoin" /* 18791 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import VoicePanelStore from "VoicePanelStore" /* 8000 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5451 */;
import VoicePanelDockConstants from "VoicePanelDockConstants" /* 11695 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, channels, dependencyMap;

let DOCK_TILE_RADIUS;
let DOCK_TILE_SIZE;
let obj3;
let size;
function useCallTransferStatus(channelId) {
  let closure_2;
  let closure_4;
  let first2;
  let glyph;
  let intl;
  let intl2;
  let intl3;
  let name;
  let obj11;
  let obj8;
  let tmp26;
  _require = channelId;
  obj = require("CallTransferDockedCall");
  const dockedSessionId = obj.useDockedSessionId(channelId);
  const items = [RTCConnectionStore];
  const items1 = [channelId];
  const obj2 = require("get initialized");
  let stateFromStores = obj2.useStateFromStores(items, () => RTCConnectionStore.getChannelId() === channelId, items1);
  const tmp5 = first2(react.useState({ connected: stateFromStores, remoteSessionId: dockedSessionId }), 2);
  const first = tmp5[0];
  const tmp7 = tmp5[1];
  const tmp8 = first2(react.useState(false), 2);
  const first1 = tmp8[0];
  dependencyMap = tmp10;
  const tmp11 = first2(react.useState(null), 2);
  first2 = tmp11[0];
  react = tmp13;
  const obj4 = require("CallTransferDevices");
  const transferDevice = obj4.useTransferDevice(dockedSessionId);
  ({ name, glyph } = transferDevice);
  const tmp15 = first.connected === stateFromStores && first.remoteSessionId === dockedSessionId;
  if (!tmp15) {
    const obj5 = { connected: stateFromStores, remoteSessionId: dockedSessionId };
    tmp7(obj5);
    const tmp17 = first.connected && !stateFromStores;
    if (tmp17) {
      tmp8[1](true);
    }
    if (stateFromStores) {
      if (null != first.remoteSessionId) {
        const obj6 = { text: intl2.string(first1(3535).tiCyVr), glyph: "phone" };
        intl2 = tmp(1113).intl;
        tmp11[1](obj6);
      }
    }
    if (null == dockedSessionId) {
      if (!stateFromStores) {
        stateFromStores = null != dockedSessionId;
      }
      if (!stateFromStores) {
        tmp11[1](null);
      }
    } else {
      const obj7 = { text: intl.formatToPlainString(first1(3535).dEp6yI, obj8), glyph };
      intl = tmp(1113).intl;
      obj8 = { deviceName: name };
      tmp11[1](obj7);
    }
  }
  const items2 = [first1];
  const effect = obj3.useEffect(() => {
    let closure_0;
    if (first1) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_2(false), 2000);
      return () => clearTimeout(closure_0);
    }
  }, items2);
  const items3 = [first2];
  const effect1 = obj3.useEffect(() => {
    let closure_0;
    if (null != first2) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_4(null), 3500);
      return () => clearTimeout(closure_0);
    }
  }, items3);
  if (null != first2) {
    const obj9 = { moment: true };
    const merged = Object.assign(first2);
    tmp26 = obj9;
  } else {
    tmp26 = null;
    if (null != dockedSessionId) {
      const obj10 = { text: intl3.formatToPlainString(first1(3535).TeD6sn, obj11), glyph, moment: false };
      intl3 = tmp(1113).intl;
      tmp26 = obj10;
      obj11 = { deviceName: name };
    }
  }
  return tmp26;
}
let react = react_mod;
const View = react_native.View;
({ DOCK_TILE_SIZE, DOCK_TILE_RADIUS } = VoicePanelDockConstants);
const jsx = Fragment.jsx;
let obj = { browser: ExperimentalBrowserTransferIcon.ExperimentalBrowserTransferIcon, computer: ExperimentalScreenTransferIcon.ExperimentalScreenTransferIcon, laptop: ExperimentalLaptopTransferIcon.ExperimentalLaptopTransferIcon, phone: ExperimentalMobilePhoneTransferIcon.ExperimentalMobilePhoneTransferIcon };
let createStyles = createStyles_mod;
let obj2 = { tile: size, button: obj3 };
size = { width: DOCK_TILE_SIZE, height: DOCK_TILE_SIZE, borderRadius: DOCK_TILE_RADIUS, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
createStyles = createStyles.createStyles;
obj3 = { borderRadius: nativeDefault.modules.button.BORDER_RADIUS };
let closure_10 = createStyles(obj2);
size = size_mod;
let result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferDock.tsx");

export function useCallTransferPanel() {
  let stateFromStores;
  obj = stateFromStores(stateFromStores[13]);
  stateFromStores = obj.useStateFromStores(stateFromStores(stateFromStores[14]).DOCK_STORES, () => {
    obj = stateFromStores(stateFromStores[14]);
    const dockCandidate = obj.getDockCandidate();
    let channelId;
    if (dockCandidate != null) {
      channelId = dockCandidate.channelId;
    }
    if (channelId == null) {
      channelId = null;
    }
    return channelId;
  }, []);
  const tmp2 = VoicePanelStore((channels) => {
    let str = "none";
    let str2 = "none";
    if (null != stateFromStores) {
      channels = channels.channels;
      let str3 = "open";
      if (!channels.has(tmp)) {
        if (channels.channels.size > 0) {
          str = "other";
        }
        str3 = str;
      }
      str2 = str3;
    }
    return str2;
  });
  let closure_1 = tmp2;
  const CallTransferExperiment = stateFromStores(stateFromStores[15]).CallTransferExperiment;
  let autoTrackExposure = null != stateFromStores;
  const useConfig = CallTransferExperiment.useConfig;
  if (autoTrackExposure) {
    let str = "other";
    autoTrackExposure = "other" !== tmp2;
  }
  let tmp4 = null;
  if (useConfig({ location: "CallTransferPanel" }, { autoTrackExposure }).enabled) {
    tmp4 = stateFromStores;
  }
  stateFromStores = tmp4;
  const ref = react.useRef(null);
  const items = [tmp4];
  const effect = react.useEffect(() => {
    const current = ref.current;
    if (null != current) {
      if (current !== stateFromStores) {
        tmp.current = null;
        if (RTCConnectionStore.getChannelId() !== current) {
          const state = VoicePanelStore.getState();
          state.setChannelPanelPIP(current, false);
          state.closeChannel(current);
        }
      }
    }
  }, items);
  const items1 = [tmp4, tmp2];
  const effect1 = react.useEffect(() => {
    if (null != stateFromStores) {
      ref.current = stateFromStores;
      if ("none" === closure_1) {
        const state = VoicePanelStore.getState();
        state.setChannelPanelPIP(stateFromStores, true);
        state.openChannel(stateFromStores);
      }
    }
  }, items1);
}
export { useCallTransferStatus };
export function CallTransferAnnouncer(channelId) {
  let c0;
  const tmp = useCallTransferStatus(channelId.channelId);
  let moment;
  if (tmp != null) {
    moment = tmp.moment;
  }
  let text = null;
  if (true === moment) {
    text = tmp.text;
  }
  c0 = text;
  const items = [text];
  const effect = react.useEffect(() => {
    if (null != c0) {
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      AccessibilityAnnouncer.announce(tmp);
    }
  }, items);
  return null;
}
export function TransferTile(glyph) {
  glyph = glyph.glyph;
  ({ size: "xs", color: nativeDefault.colors.ICON_STRONG });
  return <View style={closure_10().tile} accessible={false} importantForAccessibility="no-hide-descendants">{null}</View>;
}
export function CallTransferButton(arg0) {
  let channelId;
  let closure_0;
  let intl;
  let intl2;
  let sessionId;
  _require = undefined;
  ({ channelId, sessionId } = arg0);
  obj = require("CallTransferDevices");
  const name = obj.useTransferDevice(sessionId).name;
  const tmp = closure_10();
  const tmp2 = useDockBoxShadowDefault;
  const tmp2Result = tmp2(require("native").Shadow.SHADOW_LOW);
  _require = useGuardedVoiceJoinDefault(channelId);
  const items = [tmp.button, { boxShadow: tmp2Result }];
  ({
    variant: "active",
    size: "sm",
    icon: AssetRegistryDefault,
    accessibilityLabel: intl.string(_modDef3535["4nIedb"]),
    accessibilityHint: intl2.formatToPlainString(_modDef3535.tz2XvI, { deviceName: name }),
    onPress: function handlePress() {
      obj = HapticUtils;
      const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
      closure_0();
    }
  });
  const IconButton = require("IconButton").IconButton;
  intl = require("intl").intl;
  intl2 = require("intl").intl;
  return <View style={items}>{null}</View>;
}
