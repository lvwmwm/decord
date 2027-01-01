// Module ID: 12902
// Function ID: 12903
// Name: CharacterFallbackAbstractUI
// Dependencies: [19, 21, 12903, 12904, 12905, 7123, 6122, 2]

// Module 12902 (CharacterFallbackAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef12903 from "module_12903" /* 12903 */;
import _modDef12904 from "module_12904" /* 12904 */;
import _modDef12905 from "module_12905" /* 12905 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class CharacterFallbackAbstractUI {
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
      size = { width, height, scale: num, intrinsicWidth: 144, intrinsicHeight: 144 };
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
let obj2 = { uri: _modDef12903 };
obj[1] = obj2;
let obj3 = { uri: _modDef12904 };
obj[2] = obj3;
obj[3] = { uri: _modDef12905 };
CharacterFallbackAbstractUI.asset = { kind: "illustration", width: 144, height: 144 };
({ uri: _modDef12905 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CharacterFallbackAbstractUI.native.tsx");

export { CharacterFallbackAbstractUI };
