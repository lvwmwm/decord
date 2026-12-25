// Module ID: 18800
// Function ID: 18801
// Name: ActivitiesTogetherSpotIllustration
// Dependencies: [19, 21, 18801, 18802, 18803, 7122, 6121, 2]

// Module 18800 (ActivitiesTogetherSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef18801 from "module_18801" /* 18801 */;
import _modDef18802 from "module_18802" /* 18802 */;
import _modDef18803 from "module_18803" /* 18803 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class ActivitiesTogetherSpotIllustration {
  constructor(width) {
    let accessibilityLabel;
    let accessible;
    let obj2;
    let obj3;
    let resizeMode;
    width = width.width;
    const height = width.height;
    let num = width.scale;
    ({ accessible, accessibilityLabel, resizeMode } = width);
    if (num === undefined) {
      num = 1;
    }
    const items = [width, height, num];
    const memo = react.useMemo(() => {
      size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 162 };
      obj = react_native;
      return obj.getAssetSizeStyle(size);
    }, items);
    obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode: obj3.getAssetResizeMode(resizeMode) };
    height(num[6]);
    obj2 = width(num[5]);
    obj3 = width(num[5]);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={obj3.getAssetResizeMode(resizeMode)} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef18801 };
obj[1] = obj2;
let obj3 = { uri: _modDef18802 };
obj[2] = obj3;
obj[3] = { uri: _modDef18803 };
ActivitiesTogetherSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef18803 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ActivitiesTogetherSpotIllustration.native.tsx");

export { ActivitiesTogetherSpotIllustration };
