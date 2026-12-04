// Module ID: 20215
// Function ID: 20216
// Name: VoicePanelSoundboardButton
// Dependencies: [19, 21, 5218, 575, 11494, 20202, 18859, 18857, 20203, 1113, 6678, 13338, 8776, 2]
// Exports: default

// Module 20215 (VoicePanelSoundboardButton)
import nativeDefault from "native" /* 575 */;
import NativeViewDefault from "NativeView" /* 6678 */;
import IndicatorDot from "IndicatorDot" /* 8776 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 11494 */;
import SoundboardIcon from "SoundboardIcon" /* 13338 */;
import SoundboardNewSoundsBadgeMobileExperiment from "SoundboardNewSoundsBadgeMobileExperiment" /* 18857 */;
import useSoundboardConfig from "useSoundboardConfig" /* 18859 */;
import VoicePanelStyles from "VoicePanelStyles" /* 20202 */;
import VoicePanelAnimatedButtonWrapperDefault from "VoicePanelAnimatedButtonWrapper" /* 20203 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5218 */;
import size_mod from "module_2" /* 2 */;

const useSoundboardConfigDefault = useSoundboardConfig;

let closure_4;
let hasOwnProperty;
let size;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { circle: size, iconContainer: { position: "absolute", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }, newSoundsDot: { position: "absolute", right: 0, bottom: 0 } };
size = { width: "100%", height: "100%", borderRadius: nativeDefault.radii.round };
let closure_6 = createStyles.createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/VoicePanelSoundboardButton.tsx");

export default function SoundboardButton(arg0) {
  let color;
  let disabled;
  let disabledAccessibilityHint;
  let handlePress;
  let items;
  let items1;
  let obj7;
  let props;
  let string;
  let t;
  let tmpResult5;
  let visible;
  let wrapperSpecs;
  ({ props, wrapperSpecs } = arg0);
  const channelId = react.useContext(VoicePanelStateContextDefault).channelId;
  const tmp3 = closure_6();
  const obj = VoicePanelStyles;
  const voicePanelButtonStyles = obj.useVoicePanelButtonStyles(wrapperSpecs);
  const backgroundColor = voicePanelButtonStyles.iconBg.backgroundColor;
  const tmp6 = useSoundboardConfigDefault;
  ({ disabled, handlePress, disabledAccessibilityHint, visible } = tmp6(channelId, useSoundboardConfig.SoundboardButtonLocation.VOICE_PANEL_CONTROLS));
  tmp6(channelId, useSoundboardConfig.SoundboardButtonLocation.VOICE_PANEL_CONTROLS);
  if (disabled) {
    color = tmp(575).colors.ICON_MUTED;
  } else {
    color = voicePanelButtonStyles.iconFill.color;
  }
  const tmp4Result = SoundboardNewSoundsBadgeMobileExperiment;
  let tmp12Result = tmp4Result.useShowSoundboardNewSoundsDotMobile(channelId, "VoicePanelSoundboardButton") && !disabled;
  let tmp10Result = null;
  if (visible) {
    const element = { onPress: handlePress, disabled, props, accessibilityLabel: string(tmp12Result ? t.D923q4 : t["6EJvHt"]), accessibilityHint: disabledAccessibilityHint, children: items1 };
    const tmpResult = VoicePanelAnimatedButtonWrapperDefault;
    const intl = tmp4(1113).intl;
    string = intl.string;
    t = tmp4(1113).t;
    const obj2 = { style: items };
    items = [tmp3.circle, ];
    const obj3 = { backgroundColor };
    items[1] = obj3;
    items1 = [React3(NativeViewDefault, obj2), ];
    const obj4 = { style: tmp3.iconContainer, children: hasOwnProperty(tmpResult5, obj7) };
    const items2 = [, ];
    const obj5 = { color };
    const tmpResult4 = NativeViewDefault;
    tmpResult5 = NativeViewDefault;
    items2[0] = React3(SoundboardIcon.SoundboardIcon, obj5);
    if (tmp12Result) {
      const obj6 = { style: tmp3.newSoundsDot, children: React3(IndicatorDot.IndicatorDot, { size: "sm" }) };
      const tmpResult6 = NativeViewDefault;
      tmp12Result = tmp12(tmpResult6, obj6);
    }
    obj7 = { children: items2 };
    items2[1] = tmp12Result;
    items1[1] = React3(tmpResult4, obj4);
    tmp10Result = tmp10(tmpResult, element);
  }
  return tmp10Result;
};
