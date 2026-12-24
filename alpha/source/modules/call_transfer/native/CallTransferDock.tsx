// Module ID: 19250
// Function ID: 19251
// Name: CallTransferDock
// Dependencies: [32, 19, 17, 8181, 5594, 21, 19251, 19253, 19255, 19257, 5398, 575, 504, 12143, 12147, 1114, 3651, 19259, 5407, 16306, 19263, 8275, 19258, 5836, 19271, 2]
// Exports: CallTransferAnnouncer, CallTransferButton, CallTransferRemoteControlsButton, TransferMomentIcon, getHeldCallStatus, useCallTransferPanel

// Module 19250 (CallTransferDock)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 575 */;
import intl6 from "intl" /* 1114 */;
import _modDef3651 from "module_3651" /* 3651 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5407 */;
import HapticUtils from "HapticUtils" /* 5836 */;
import CallTransferDockedCall from "CallTransferDockedCall" /* 12143 */;
import useDockBoxShadowDefault from "useDockBoxShadow" /* 16306 */;
import ExperimentalBrowserTransferIcon from "ExperimentalBrowserTransferIcon" /* 19251 */;
import ExperimentalScreenTransferIcon from "ExperimentalScreenTransferIcon" /* 19253 */;
import ExperimentalLaptopTransferIcon from "ExperimentalLaptopTransferIcon" /* 19255 */;
import ExperimentalMobilePhoneTransferIcon from "ExperimentalMobilePhoneTransferIcon" /* 19257 */;
import AssetRegistryDefault from "AssetRegistry" /* 19258 */;
import CallTransferDevices from "CallTransferDevices" /* 19259 */;
import useGuardedVoiceJoinDefault from "useGuardedVoiceJoin" /* 19263 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 19271 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import VoicePanelStore from "VoicePanelStore" /* 8181 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5594 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const nativeDefault = native;
let _require, channels, dependencyMap;

let obj3;
function useCallTransferStatus(channelId) {
  let closure_2;
  let closure_4;
  let first2;
  let glyph;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let name;
  let obj12;
  let obj8;
  let obj9;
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
        const obj6 = { text: intl3.string(first1(3651).tiCyVr), announcement: intl4.string(first1(3651).G9jQWL), glyph: "phone" };
        intl3 = tmp(1114).intl;
        intl4 = tmp(1114).intl;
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
      const obj7 = { text: intl.formatToPlainString(first1(3651).dEp6yI, obj8), announcement: intl2.formatToPlainString(first1(3651).xLiOC0, obj9), glyph };
      intl = tmp(1114).intl;
      obj8 = { deviceName: name };
      intl2 = tmp(1114).intl;
      obj9 = { deviceName: name };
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
    const obj10 = { moment: true };
    const merged = Object.assign(first2);
    tmp26 = obj10;
  } else {
    tmp26 = null;
    if (null != dockedSessionId) {
      const obj11 = { text: intl5.formatToPlainString(first1(3651).TeD6sn, obj12), glyph, moment: false };
      intl5 = tmp(1114).intl;
      tmp26 = obj11;
      obj12 = { deviceName: name };
    }
  }
  return tmp26;
}
let react = react_mod;
const View = react_native.View;
const jsx = Fragment.jsx;
let obj = { browser: ExperimentalBrowserTransferIcon.ExperimentalBrowserTransferIcon, computer: ExperimentalScreenTransferIcon.ExperimentalScreenTransferIcon, laptop: ExperimentalLaptopTransferIcon.ExperimentalLaptopTransferIcon, phone: ExperimentalMobilePhoneTransferIcon.ExperimentalMobilePhoneTransferIcon };
let obj2 = { button: obj3 };
obj3 = { borderRadius: nativeDefault.modules.button.BORDER_RADIUS };
let closure_10 = createStyles.createStyles(obj2);
let result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferDock.tsx");

export function useCallTransferPanel() {
  let stateFromStores;
  obj = stateFromStores(stateFromStores[12]);
  stateFromStores = obj.useStateFromStores(stateFromStores(stateFromStores[13]).DOCK_STORES, () => {
    obj = stateFromStores(stateFromStores[13]);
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
  const CallTransferExperiment = stateFromStores(stateFromStores[14]).CallTransferExperiment;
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
export function getHeldCallStatus(name, glyph) {
  let intl;
  obj = { text: intl.formatToPlainString(_modDef3651.TeD6sn, obj2), glyph, moment: false };
  intl = intl6.intl;
  return obj;
}
export { useCallTransferStatus };
export function CallTransferAnnouncer(channelId) {
  let announcement;
  const tmp = useCallTransferStatus(channelId.channelId);
  let moment;
  if (tmp != null) {
    moment = tmp.moment;
  }
  announcement = null;
  if (true === moment) {
    announcement = tmp.announcement;
  }
  const items = [announcement];
  const effect = react.useEffect(() => {
    if (null != announcement) {
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      AccessibilityAnnouncer.announce(tmp);
    }
  }, items);
  return null;
}
export function TransferMomentIcon(arg0) {
  obj = { size: "xs", color: nativeDefault.colors.ICON_VOICE_CONNECTED, accessible: false };
  return jsx(obj[arg0.glyph], { size: "xs", color: nativeDefault.colors.ICON_VOICE_CONNECTED, accessible: false });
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
    accessibilityLabel: intl.string(_modDef3651["4nIedb"]),
    accessibilityHint: intl2.formatToPlainString(_modDef3651.tz2XvI, { deviceName: name }),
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
export function CallTransferRemoteControlsButton(arg0) {
  let channelId;
  let intl;
  let intl2;
  let obj5;
  let onPress;
  ({ channelId, onPress } = arg0);
  const tmp = closure_10();
  const tmp4 = useDockBoxShadowDefault;
  const tmp4Result = tmp4(native.Shadow.SHADOW_LOW);
  obj = CallTransferDockedCall;
  const remoteControlsSessionId = obj.useRemoteControlsSessionId(channelId);
  CallTransferDevices;
  let tmp10 = null;
  if (null != remoteControlsSessionId) {
    const items = [tmp.button, ];
    const obj3 = { boxShadow: tmp4Result };
    items[1] = obj3;
    ({ variant: "secondary", size: "sm", icon: AssetRegistryDefault2, accessibilityLabel: intl.string(intl6.t.PdRCRg), accessibilityHint: intl2.formatToPlainString(_modDef3651.uWHJZf, obj5), onPress });
    const IconButton = tmp5(8275).IconButton;
    intl = tmp5(1114).intl;
    intl2 = tmp5(1114).intl;
    tmp10 = <View style={items}>{null}</View>;
    obj5 = { deviceName: tmp9 };
  }
  return tmp10;
}
