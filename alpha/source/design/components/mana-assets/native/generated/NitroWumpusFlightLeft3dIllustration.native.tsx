// Module ID: 14610
// Function ID: 14611
// Name: NitroWumpusFlightLeft3dIllustration
// Dependencies: [19, 21, 14611, 14612, 14613, 7123, 6122, 2]

// Module 14610 (NitroWumpusFlightLeft3dIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef14611 from "module_14611" /* 14611 */;
import _modDef14612 from "module_14612" /* 14612 */;
import _modDef14613 from "module_14613" /* 14613 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class NitroWumpusFlightLeft3dIllustration {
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
let obj2 = { uri: _modDef14611 };
obj[1] = obj2;
let obj3 = { uri: _modDef14612 };
obj[2] = obj3;
obj[3] = { uri: _modDef14613 };
NitroWumpusFlightLeft3dIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef14613 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/NitroWumpusFlightLeft3dIllustration.native.tsx");

export { NitroWumpusFlightLeft3dIllustration };
