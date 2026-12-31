// Module ID: 15136
// Function ID: 15137
// Name: ExperimentalJoinStreamAbstractUI
// Dependencies: [19, 21, 15137, 15138, 15139, 7123, 6122, 2]

// Module 15136 (ExperimentalJoinStreamAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef15137 from "module_15137" /* 15137 */;
import _modDef15138 from "module_15138" /* 15138 */;
import _modDef15139 from "module_15139" /* 15139 */;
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
let obj2 = { uri: _modDef15137 };
obj[1] = obj2;
let obj3 = { uri: _modDef15138 };
obj[2] = obj3;
obj[3] = { uri: _modDef15139 };
ExperimentalJoinStreamAbstractUI.asset = { kind: "illustration", width: 360, height: 202 };
({ uri: _modDef15139 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ExperimentalJoinStreamAbstractUI.native.tsx");

export { ExperimentalJoinStreamAbstractUI };
