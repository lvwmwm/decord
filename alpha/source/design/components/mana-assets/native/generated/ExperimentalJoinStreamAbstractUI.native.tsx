// Module ID: 15055
// Function ID: 15056
// Name: ExperimentalJoinStreamAbstractUI
// Dependencies: [19, 21, 15056, 15057, 15058, 7123, 6122, 2]

// Module 15055 (ExperimentalJoinStreamAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef15056 from "module_15056" /* 15056 */;
import _modDef15057 from "module_15057" /* 15057 */;
import _modDef15058 from "module_15058" /* 15058 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class ExperimentalJoinStreamAbstractUI {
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
      size = { width, height, scale: num, intrinsicWidth: 360, intrinsicHeight: 202 };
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
let obj2 = { uri: _modDef15056 };
obj[1] = obj2;
let obj3 = { uri: _modDef15057 };
obj[2] = obj3;
obj[3] = { uri: _modDef15058 };
ExperimentalJoinStreamAbstractUI.asset = { kind: "illustration", width: 360, height: 202 };
({ uri: _modDef15058 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ExperimentalJoinStreamAbstractUI.native.tsx");

export { ExperimentalJoinStreamAbstractUI };
