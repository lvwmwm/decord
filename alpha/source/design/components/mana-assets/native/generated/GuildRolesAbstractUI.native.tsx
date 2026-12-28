// Module ID: 12811
// Function ID: 12812
// Name: GuildRolesAbstractUI
// Dependencies: [19, 21, 12812, 12813, 12814, 7122, 6121, 2]

// Module 12811 (GuildRolesAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef12812 from "module_12812" /* 12812 */;
import _modDef12813 from "module_12813" /* 12813 */;
import _modDef12814 from "module_12814" /* 12814 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class GuildRolesAbstractUI {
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
let obj2 = { uri: _modDef12812 };
obj[1] = obj2;
let obj3 = { uri: _modDef12813 };
obj[2] = obj3;
obj[3] = { uri: _modDef12814 };
GuildRolesAbstractUI.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef12814 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GuildRolesAbstractUI.native.tsx");

export { GuildRolesAbstractUI };
