// Module ID: 12809
// Function ID: 12810
// Name: GuildInviteAbstractUI
// Dependencies: [19, 21, 12810, 12811, 12812, 7122, 6121, 2]

// Module 12809 (GuildInviteAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef12810 from "module_12810" /* 12810 */;
import _modDef12811 from "module_12811" /* 12811 */;
import _modDef12812 from "module_12812" /* 12812 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class GuildInviteAbstractUI {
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
let obj2 = { uri: _modDef12810 };
obj[1] = obj2;
let obj3 = { uri: _modDef12811 };
obj[2] = obj3;
obj[3] = { uri: _modDef12812 };
GuildInviteAbstractUI.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef12812 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GuildInviteAbstractUI.native.tsx");

export { GuildInviteAbstractUI };
