// Module ID: 19175
// Function ID: 19176
// Name: PrivateProfileAbstractUI
// Dependencies: [19, 21, 19176, 19177, 19178, 7122, 6121, 2]

// Module 19175 (PrivateProfileAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef19176 from "module_19176" /* 19176 */;
import _modDef19177 from "module_19177" /* 19177 */;
import _modDef19178 from "module_19178" /* 19178 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class PrivateProfileAbstractUI {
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
let obj2 = { uri: _modDef19176 };
obj[1] = obj2;
let obj3 = { uri: _modDef19177 };
obj[2] = obj3;
obj[3] = { uri: _modDef19178 };
PrivateProfileAbstractUI.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef19178 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PrivateProfileAbstractUI.native.tsx");

export { PrivateProfileAbstractUI };
