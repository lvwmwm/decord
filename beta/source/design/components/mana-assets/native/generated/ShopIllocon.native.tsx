// Module ID: 19748
// Function ID: 19749
// Name: ShopIllocon
// Dependencies: [19, 21, 19749, 19750, 19751, 6900, 5904, 2]
// Exports: ShopIllocon

// Module 19748 (ShopIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef19749 from "module_19749" /* 19749 */;
import _modDef19750 from "module_19750" /* 19750 */;
import _modDef19751 from "module_19751" /* 19751 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19749 };
obj[1] = obj2;
obj[2] = { uri: _modDef19750 };
({ uri: _modDef19750 });
obj[3] = { uri: _modDef19751 };
({ uri: _modDef19751 });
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
  obj2 = num(6900);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
