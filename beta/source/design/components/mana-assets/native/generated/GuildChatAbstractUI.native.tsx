// Module ID: 12803
// Function ID: 12804
// Name: GuildChatAbstractUI
// Dependencies: [19, 21, 12804, 12805, 12806, 7120, 6119, 2]

// Module 12803 (GuildChatAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7120 */;
import _modDef12804 from "module_12804" /* 12804 */;
import _modDef12805 from "module_12805" /* 12805 */;
import _modDef12806 from "module_12806" /* 12806 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class GuildChatAbstractUI {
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
let obj2 = { uri: _modDef12804 };
obj[1] = obj2;
let obj3 = { uri: _modDef12805 };
obj[2] = obj3;
obj[3] = { uri: _modDef12806 };
GuildChatAbstractUI.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef12806 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GuildChatAbstractUI.native.tsx");

export { GuildChatAbstractUI };
