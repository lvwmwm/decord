// Module ID: 14515
// Function ID: 14516
// Name: NitroWumpusFlightLeft3dIllustration
// Dependencies: [19, 21, 14516, 14517, 14518, 7122, 6121, 2]

// Module 14515 (NitroWumpusFlightLeft3dIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef14516 from "module_14516" /* 14516 */;
import _modDef14517 from "module_14517" /* 14517 */;
import _modDef14518 from "module_14518" /* 14518 */;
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
let obj2 = { uri: _modDef14516 };
obj[1] = obj2;
let obj3 = { uri: _modDef14517 };
obj[2] = obj3;
obj[3] = { uri: _modDef14518 };
NitroWumpusFlightLeft3dIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef14518 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/NitroWumpusFlightLeft3dIllustration.native.tsx");

export { NitroWumpusFlightLeft3dIllustration };
