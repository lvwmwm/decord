// Module ID: 12515
// Function ID: 12516
// Name: GuildChatAbstractUI
// Dependencies: [19, 21, 12516, 12517, 12518, 7027, 6027, 2]
// Exports: GuildChatAbstractUI

// Module 12515 (GuildChatAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7027 */;
import _modDef12516 from "module_12516" /* 12516 */;
import _modDef12517 from "module_12517" /* 12517 */;
import _modDef12518 from "module_12518" /* 12518 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12516 };
obj[1] = obj2;
let obj3 = { uri: _modDef12517 };
obj[2] = obj3;
obj[3] = { uri: _modDef12518 };
({ uri: _modDef12518 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GuildChatAbstractUI.native.tsx");

export function GuildChatAbstractUI(width) {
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
