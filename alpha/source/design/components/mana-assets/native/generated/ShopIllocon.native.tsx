// Module ID: 20093
// Function ID: 20094
// Name: ShopIllocon
// Dependencies: [19, 21, 20094, 20095, 20096, 7027, 6027, 2]
// Exports: ShopIllocon

// Module 20093 (ShopIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef20094 from "module_20094" /* 20094 */;
import _modDef20095 from "module_20095" /* 20095 */;
import _modDef20096 from "module_20096" /* 20096 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20094 };
obj[1] = obj2;
obj[2] = { uri: _modDef20095 };
({ uri: _modDef20095 });
obj[3] = { uri: _modDef20096 };
({ uri: _modDef20096 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ShopIllocon.native.tsx");

export function ShopIllocon(size) {
  let accessibilityLabel;
  let accessible;
  let obj2;
  let resizeMode;
  let num = size.size;
  ({ accessible, accessibilityLabel, resizeMode } = size);
  if (num === undefined) {
    num = 64;
  }
  const items = [num];
  const memo = react.useMemo(() => {
    size = { width: num, height: num, intrinsicWidth: 64, intrinsicHeight: 64 };
    obj = react_native;
    return obj.getAssetSizeStyle(size);
  }, items);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode };
  FastImageDefault;
  obj2 = num(7027);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
