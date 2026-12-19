// Module ID: 17150
// Function ID: 17151
// Name: PasskeysSpotIllustration
// Dependencies: [19, 21, 17151, 17152, 17153, 7024, 6023, 2]

// Module 17150 (PasskeysSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef17151 from "module_17151" /* 17151 */;
import _modDef17152 from "module_17152" /* 17152 */;
import _modDef17153 from "module_17153" /* 17153 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class PasskeysSpotIllustration {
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
let obj2 = { uri: _modDef17151 };
obj[1] = obj2;
let obj3 = { uri: _modDef17152 };
obj[2] = obj3;
obj[3] = { uri: _modDef17153 };
PasskeysSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef17153 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PasskeysSpotIllustration.native.tsx");

export { PasskeysSpotIllustration };
