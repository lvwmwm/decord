// Module ID: 12807
// Function ID: 12808
// Name: GuildInviteAbstractUI
// Dependencies: [19, 21, 12808, 12809, 12810, 7120, 6119, 2]

// Module 12807 (GuildInviteAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7120 */;
import _modDef12808 from "module_12808" /* 12808 */;
import _modDef12809 from "module_12809" /* 12809 */;
import _modDef12810 from "module_12810" /* 12810 */;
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
let obj2 = { uri: _modDef12808 };
obj[1] = obj2;
let obj3 = { uri: _modDef12809 };
obj[2] = obj3;
obj[3] = { uri: _modDef12810 };
GuildInviteAbstractUI.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef12810 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GuildInviteAbstractUI.native.tsx");

export { GuildInviteAbstractUI };
