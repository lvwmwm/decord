// Module ID: 12681
// Function ID: 12682
// Name: GuildFallbackAbstractUI
// Dependencies: [19, 21, 12682, 12683, 12684, 7122, 6121, 2]

// Module 12681 (GuildFallbackAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef12682 from "module_12682" /* 12682 */;
import _modDef12683 from "module_12683" /* 12683 */;
import _modDef12684 from "module_12684" /* 12684 */;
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
let obj2 = { uri: _modDef12682 };
obj[1] = obj2;
let obj3 = { uri: _modDef12683 };
obj[2] = obj3;
obj[3] = { uri: _modDef12684 };
GuildFallbackAbstractUI.asset = { kind: "illustration", width: 144, height: 144 };
({ uri: _modDef12684 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GuildFallbackAbstractUI.native.tsx");

export { GuildFallbackAbstractUI };
