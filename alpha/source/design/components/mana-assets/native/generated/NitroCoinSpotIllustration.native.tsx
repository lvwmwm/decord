// Module ID: 9620
// Function ID: 9621
// Name: NitroCoinSpotIllustration
// Dependencies: [19, 21, 9621, 9622, 9623, 7024, 6023, 2]

// Module 9620 (NitroCoinSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef9621 from "module_9621" /* 9621 */;
import _modDef9622 from "module_9622" /* 9622 */;
import _modDef9623 from "module_9623" /* 9623 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class NitroCoinSpotIllustration {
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
let obj2 = { uri: _modDef9621 };
obj[1] = obj2;
let obj3 = { uri: _modDef9622 };
obj[2] = obj3;
obj[3] = { uri: _modDef9623 };
NitroCoinSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef9623 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/NitroCoinSpotIllustration.native.tsx");

export { NitroCoinSpotIllustration };
