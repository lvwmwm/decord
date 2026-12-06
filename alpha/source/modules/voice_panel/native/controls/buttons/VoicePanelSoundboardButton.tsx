// Module ID: 19985
// Function ID: 19986
// Name: VoicePanelSoundboardButton
// Dependencies: [32, 19, 5035, 21, 5186, 575, 11547, 19972, 18630, 18628, 504, 8845, 18631, 19986, 19973, 1113, 6653, 13398, 8748, 19987, 2]
// Exports: default

// Module 19985 (VoicePanelSoundboardButton)
import nativeDefault from "native" /* 575 */;
import NativeViewDefault from "NativeView" /* 6653 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 11547 */;
import useSoundboardConfigDefault from "useSoundboardConfig" /* 18630 */;
import VoicePanelAnimatedButtonWrapperDefault from "VoicePanelAnimatedButtonWrapper" /* 19973 */;
import useSoundboardCoachmarkDefault from "useSoundboardCoachmark" /* 19986 */;
import SoundboardButtonCoachmarkDefault from "SoundboardButtonCoachmark" /* 19987 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let size;
({ jsx: metroRequire, jsxs: metroImportDefault, Fragment: metroImportAll } = Fragment);
let obj = { circle: size, iconContainer: { position: "absolute", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }, newSoundsDot: { position: "absolute", right: 0, bottom: 0 } };
size = { width: "100%", height: "100%", borderRadius: nativeDefault.radii.round };
let closure_9 = createStyles.createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/VoicePanelSoundboardButton.tsx");

export default function SoundboardButton(wrapperSpecs) {
  let color;
  let disabled;
  let disabledAccessibilityHint;
  let handlePress;
  let items1;
  let items2;
  let items4;
  let obj9;
  let string;
  let t;
  let tmpResult5;
  let visible;
  wrapperSpecs = wrapperSpecs.wrapperSpecs;
  const props = wrapperSpecs.props;
  const channelId = react.useContext(VoicePanelStateContextDefault).channelId;
  const tmp3 = closure_9();
  const obj2 = channelId(19972);
  const voicePanelButtonStyles = obj2.useVoicePanelButtonStyles(wrapperSpecs);
  const backgroundColor = voicePanelButtonStyles.iconBg.backgroundColor;
  const tmp6 = useSoundboardConfigDefault;
  ({ disabled, visible, handlePress, disabledAccessibilityHint } = tmp6(channelId, channelId(18630).SoundboardButtonLocation.VOICE_PANEL_CONTROLS));
  tmp6(channelId, channelId(18630).SoundboardButtonLocation.VOICE_PANEL_CONTROLS);
  const obj = react;
  if (disabled) {
    color = tmp(575).colors.ICON_MUTED;
  } else {
    color = voicePanelButtonStyles.iconFill.color;
  }
  const tmp4Result = channelId(18628);
  let tmp22Result = tmp4Result.useShowSoundboardNewSoundsDotMobile(channelId, "VoicePanelSoundboardButton") && !disabled;
  const items = [ChannelStore];
  const tmp4Result4 = channelId(504);
  const stateFromStores = tmp4Result4.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const tmp4Result5 = channelId(8845);
  const derivedStateFromSharedValue = tmp4Result5.useDerivedStateFromSharedValue(wrapperSpecs, (hidden) => !hidden.hidden);
  let tmp12 = visible;
  const useSoundboardMobileNUXConfig = channelId(18631).useSoundboardMobileNUXConfig;
  channelId(18631);
  if (visible) {
    tmp12 = derivedStateFromSharedValue;
  }
  const soundboardMobileNUXConfig = useSoundboardMobileNUXConfig({ location: "VoicePanelSoundboardButton", trackExposure: tmp12 });
  const ref = obj.useRef(null);
  _slicedToArray(useSoundboardCoachmarkDefault(channelId, wrapperSpecs), 2);
  let tmp19Result = null;
  if (visible) {
    const element = { onPress: handlePress, disabled, props, accessibilityLabel: string(tmp22Result ? t.D923q4 : t["6EJvHt"]), accessibilityHint: disabledAccessibilityHint, children: items2 };
    const tmpResult = VoicePanelAnimatedButtonWrapperDefault;
    const intl = tmp4(1113).intl;
    string = intl.string;
    t = tmp4(1113).t;
    const obj3 = { style: items1 };
    items1 = [tmp3.circle, ];
    const obj4 = { backgroundColor };
    items1[1] = obj4;
    items2 = [closure_6(NativeViewDefault, obj3), ];
    const obj5 = { ref, style: tmp3.iconContainer, children: closure_7(tmpResult5, obj9) };
    const items3 = [, ];
    const obj6 = { color };
    const tmpResult4 = NativeViewDefault;
    tmpResult5 = NativeViewDefault;
    items3[0] = closure_6(channelId(13398).SoundboardIcon, obj6);
    const tmp20 = closure_8;
    if (tmp22Result) {
      const obj7 = { style: tmp3.newSoundsDot, children: closure_6(channelId(8748).IndicatorDot, { size: "sm" }) };
      const tmpResult6 = NativeViewDefault;
      tmp22Result = tmp22(tmpResult6, obj7);
    }
    const obj8 = { children: items4 };
    obj9 = { children: items3 };
    items3[1] = tmp22Result;
    items2[1] = closure_6(tmpResult4, obj5);
    items4 = [closure_7(tmpResult, element), ];
    const obj10 = { anchorRef: ref, isVisible: tmp16, channel: stateFromStores, markAsDismissed: tmp17 };
    items4[1] = closure_6(SoundboardButtonCoachmarkDefault, obj10);
    tmp19Result = tmp19(tmp20, obj8);
  }
  return tmp19Result;
};
