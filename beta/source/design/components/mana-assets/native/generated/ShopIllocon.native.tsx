// Module ID: 19966
// Function ID: 19967
// Name: ShopIllocon
// Dependencies: [19, 21, 19967, 19968, 19969, 6957, 5958, 2]
// Exports: ShopIllocon

// Module 19966 (ShopIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _modDef19967 from "module_19967" /* 19967 */;
import _modDef19968 from "module_19968" /* 19968 */;
import _modDef19969 from "module_19969" /* 19969 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19967 };
obj[1] = obj2;
obj[2] = { uri: _modDef19968 };
({ uri: _modDef19968 });
obj[3] = { uri: _modDef19969 };
({ uri: _modDef19969 });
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
  obj2 = num(6957);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
