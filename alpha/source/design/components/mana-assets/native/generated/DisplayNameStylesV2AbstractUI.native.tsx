// Module ID: 20289
// Function ID: 20290
// Name: DisplayNameStylesV2AbstractUI
// Dependencies: [19, 21, 20290, 20291, 20292, 7122, 6121, 2]

// Module 20289 (DisplayNameStylesV2AbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef20290 from "module_20290" /* 20290 */;
import _modDef20291 from "module_20291" /* 20291 */;
import _modDef20292 from "module_20292" /* 20292 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class DisplayNameStylesV2AbstractUI {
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
let obj2 = { uri: _modDef20290 };
obj[1] = obj2;
let obj3 = { uri: _modDef20291 };
obj[2] = obj3;
obj[3] = { uri: _modDef20292 };
DisplayNameStylesV2AbstractUI.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef20292 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/DisplayNameStylesV2AbstractUI.native.tsx");

export { DisplayNameStylesV2AbstractUI };
