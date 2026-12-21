// Module ID: 12557
// Function ID: 12558
// Name: GuildFallbackAbstractUI
// Dependencies: [19, 21, 12558, 12559, 12560, 7024, 6023, 2]

// Module 12557 (GuildFallbackAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef12558 from "module_12558" /* 12558 */;
import _modDef12559 from "module_12559" /* 12559 */;
import _modDef12560 from "module_12560" /* 12560 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class GuildFallbackAbstractUI {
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
let obj2 = { uri: _modDef12558 };
obj[1] = obj2;
let obj3 = { uri: _modDef12559 };
obj[2] = obj3;
obj[3] = { uri: _modDef12560 };
GuildFallbackAbstractUI.asset = { kind: "illustration", width: 144, height: 144 };
({ uri: _modDef12560 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GuildFallbackAbstractUI.native.tsx");

export { GuildFallbackAbstractUI };
