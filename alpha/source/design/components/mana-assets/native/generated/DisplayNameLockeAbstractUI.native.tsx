// Module ID: 19985
// Function ID: 19986
// Name: DisplayNameLockeAbstractUI
// Dependencies: [19, 21, 19986, 19987, 19988, 7024, 6023, 2]

// Module 19985 (DisplayNameLockeAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef19986 from "module_19986" /* 19986 */;
import _modDef19987 from "module_19987" /* 19987 */;
import _modDef19988 from "module_19988" /* 19988 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class DisplayNameLockeAbstractUI {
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
      size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 123 };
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
let obj2 = { uri: _modDef19986 };
obj[1] = obj2;
let obj3 = { uri: _modDef19987 };
obj[2] = obj3;
obj[3] = { uri: _modDef19988 };
DisplayNameLockeAbstractUI.asset = { kind: "illustration", width: 288, height: 123 };
({ uri: _modDef19988 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/DisplayNameLockeAbstractUI.native.tsx");

export { DisplayNameLockeAbstractUI };
