// Module ID: 14319
// Function ID: 14320
// Name: VolumeSlider
// Dependencies: [19, 17, 5398, 21, 14320, 5558, 12780, 6768, 1113, 2]
// Exports: default

// Module 14319 (VolumeSlider)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 5398 */;
import PerceptualVolumeUtils from "PerceptualVolumeUtils" /* 5558 */;
import Slider2 from "Slider" /* 14320 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

function formatVolume(arg0) {
  return "" + Math.round(arg0) + "%";
}
const View = react_native.View;
let closure_3 = Constants.MAX_EMBEDDED_VOLUME_PERCEPTUAL;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("components_native/common/VolumeSlider.tsx");

export default function VolumeSlider(maxVolume) {
  let accessibilityLabel;
  let obj3;
  let style;
  let value;
  maxVolume = maxVolume.maxVolume;
  ({ style, value } = maxVolume);
  if (maxVolume === undefined) {
    maxVolume = closure_3;
  }
  ({ onValueChange: require, accessibilityLabel } = maxVolume);
  ({
    value: obj3.amplitudeToPerceptual(value),
    maxValue: maxVolume,
    onChange(arg0) {
      const obj = PerceptualVolumeUtils;
      return require(obj.perceptualToAmplitude(arg0));
    },
    formatValue: formatVolume,
    startIcon: null,
    endIcon: null,
    accessibilityLabel
  });
  const Slider = Slider2.Slider;
  obj3 = PerceptualVolumeUtils;
  if (accessibilityLabel == null) {
    const intl = tmp3(1113).intl;
    accessibilityLabel = intl.string(tmp3(1113).t.xPHVBs);
  }
  return <tmp2 style={style}>{null}</tmp2>;
};
