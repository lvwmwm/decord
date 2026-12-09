// Module ID: 20104
// Function ID: 20105
// Name: VoicePanelSoundboardButton
// Dependencies: [32, 19, 5053, 21, 5204, 575, 11620, 20096, 18736, 18731, 504, 8870, 18737, 20105, 20097, 1113, 6671, 18733, 13476, 20106, 2]
// Exports: default

// Module 20104 (VoicePanelSoundboardButton)
import nativeDefault from "native" /* 575 */;
import NativeViewDefault from "NativeView" /* 6671 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 11620 */;
import useSoundboardConfigDefault from "useSoundboardConfig" /* 18736 */;
import VoicePanelAnimatedButtonWrapperDefault from "VoicePanelAnimatedButtonWrapper" /* 20097 */;
import useSoundboardCoachmarkDefault from "useSoundboardCoachmark" /* 20105 */;
import SoundboardButtonCoachmarkDefault from "SoundboardButtonCoachmark" /* 20106 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
import size_mod from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let size;
({ jsx: metroRequire, jsxs: metroImportDefault, Fragment: metroImportAll } = Fragment);
let obj = { circle: size, iconContainer: { position: "absolute", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" } };
size = { width: "100%", height: "100%", borderRadius: nativeDefault.radii.round };
let closure_9 = createStyles.createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/VoicePanelSoundboardButton.tsx");

export default function SoundboardButton(wrapperSpecs) {
  let SoundboardIcon;
  let color;
  let disabled;
  let disabledAccessibilityHint;
  let handlePress;
  let items1;
  let items2;
  let items3;
  let obj7;
  let string;
  let t;
  let visible;
  wrapperSpecs = wrapperSpecs.wrapperSpecs;
  const props = wrapperSpecs.props;
  const channelId = react.useContext(VoicePanelStateContextDefault).channelId;
  const tmp3 = closure_9();
  const obj2 = channelId(20096);
  const voicePanelButtonStyles = obj2.useVoicePanelButtonStyles(wrapperSpecs);
  const backgroundColor = voicePanelButtonStyles.iconBg.backgroundColor;
  const tmp6 = useSoundboardConfigDefault;
  ({ disabled, visible, handlePress, disabledAccessibilityHint } = tmp6(channelId, channelId(18736).SoundboardButtonLocation.VOICE_PANEL_CONTROLS));
  tmp6(channelId, channelId(18736).SoundboardButtonLocation.VOICE_PANEL_CONTROLS);
  const obj = react;
  if (disabled) {
    color = tmp(575).colors.ICON_MUTED;
  } else {
    color = voicePanelButtonStyles.iconFill.color;
  }
  const tmp4Result = channelId(18731);
  const tmp8 = tmp4Result.useShowSoundboardNewSoundsDotMobile(channelId, "VoicePanelSoundboardButton") && !disabled;
  const items = [ChannelStore];
  const tmp4Result4 = channelId(504);
  const stateFromStores = tmp4Result4.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const tmp4Result5 = channelId(8870);
  const derivedStateFromSharedValue = tmp4Result5.useDerivedStateFromSharedValue(wrapperSpecs, (hidden) => !hidden.hidden);
  let tmp12 = visible;
  const useSoundboardMobileNUXConfig = channelId(18737).useSoundboardMobileNUXConfig;
  channelId(18737);
  if (visible) {
    tmp12 = derivedStateFromSharedValue;
  }
  const soundboardMobileNUXConfig = useSoundboardMobileNUXConfig({ location: "VoicePanelSoundboardButton", trackExposure: tmp12 });
  const ref = obj.useRef(null);
  _slicedToArray(useSoundboardCoachmarkDefault(channelId, wrapperSpecs), 2);
  let tmp19Result = null;
  if (visible) {
    const element = { onPress: handlePress, disabled, props, accessibilityLabel: string(tmp8 ? t.D923q4 : t["6EJvHt"]), accessibilityHint: disabledAccessibilityHint, children: items2 };
    const tmpResult = VoicePanelAnimatedButtonWrapperDefault;
    const intl = tmp4(1113).intl;
    string = intl.string;
    t = tmp4(1113).t;
    const obj3 = { style: items1 };
    items1 = [tmp3.circle, ];
    const obj4 = { backgroundColor };
    items1[1] = obj4;
    items2 = [closure_6(NativeViewDefault, obj3), ];
    const obj5 = { ref, style: tmp3.iconContainer, children: closure_6(SoundboardIcon, obj7) };
    const tmp20 = closure_8;
    const tmpResult2 = NativeViewDefault;
    if (tmp8) {
      SoundboardIcon = tmp4(18733).SoundboardNewIcon;
    } else {
      SoundboardIcon = tmp4(13476).SoundboardIcon;
    }
    const obj6 = { children: items3 };
    obj7 = { color };
    items2[1] = closure_6(tmpResult2, obj5);
    items3 = [closure_7(tmpResult, element), ];
    const obj8 = { anchorRef: ref, isVisible: tmp16, channel: stateFromStores, markAsDismissed: tmp17 };
    items3[1] = closure_6(SoundboardButtonCoachmarkDefault, obj8);
    tmp19Result = tmp19(tmp20, obj6);
  }
  return tmp19Result;
};
