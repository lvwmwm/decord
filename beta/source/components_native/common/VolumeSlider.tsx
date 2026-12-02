// Module ID: 10456
// Function ID: 10457
// Name: VolumeSlider
// Dependencies: [19, 17, 5913, 21, 10457, 6062, 10460, 7225, 1112, 2]
// Exports: default

// Module 10456 (VolumeSlider)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 5913 */;
import PerceptualVolumeUtils from "PerceptualVolumeUtils" /* 6062 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

function formatVolume(arg0) {
  return "" + Math.round(arg0) + "%";
}
const View = react_native.View;
let closure_3 = Constants.MAX_EMBEDDED_VOLUME_PERCEPTUAL;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("components_native/common/VolumeSlider.tsx");

export default function VolumeSlider(style) {
  let accessibilityLabel;
  let maxVolume;
  let showIcons;
  let value;
  ({ value, maxVolume } = style);
  style = style.style;
  if (maxVolume === undefined) {
    maxVolume = closure_3;
  }
  let onChange = style.onValueChange;
  ({ accessibilityLabel, showIcons } = style);
  if (showIcons === undefined) {
    showIcons = true;
  }
  let flag = style.linear;
  if (flag === undefined) {
    flag = false;
  }
  let result = value;
  const Slider = onChange(10457).Slider;
  if (!flag) {
    const tmp3Result = onChange(6062);
    result = tmp3Result.amplitudeToPerceptual(value);
  }
  if (!flag) {
    onChange = (dependencyMap) => {
      const obj = PerceptualVolumeUtils;
      return fn(obj.perceptualToAmplitude(dependencyMap));
    };
  }
  let tmpResult = null;
  if (showIcons) {
    tmpResult = tmp(tmp3(10460).VoiceXIcon, {});
  }
  let tmpResult2 = null;
  if (showIcons) {
    tmpResult2 = tmp(tmp3(7225).VoiceNormalIcon, {});
  }
  if (accessibilityLabel == null) {
    const intl = tmp3(1112).intl;
    accessibilityLabel = intl.string(tmp3(1112).t.xPHVBs);
  }
  return <tmp2 style={style}>{null}</tmp2>;
};
