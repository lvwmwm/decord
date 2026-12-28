// Module ID: 14814
// Function ID: 14815
// Name: MicrophoneSpotIllustration
// Dependencies: [19, 21, 14815, 14816, 14817, 7122, 6121, 2]

// Module 14814 (MicrophoneSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef14815 from "module_14815" /* 14815 */;
import _modDef14816 from "module_14816" /* 14816 */;
import _modDef14817 from "module_14817" /* 14817 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class MicrophoneSpotIllustration {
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
      size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 192 };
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
let obj2 = { uri: _modDef14815 };
obj[1] = obj2;
let obj3 = { uri: _modDef14816 };
obj[2] = obj3;
obj[3] = { uri: _modDef14817 };
MicrophoneSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef14817 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/MicrophoneSpotIllustration.native.tsx");

export { MicrophoneSpotIllustration };
