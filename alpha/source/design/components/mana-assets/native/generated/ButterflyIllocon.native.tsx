// Module ID: 19308
// Function ID: 19309
// Name: ButterflyIllocon
// Dependencies: [19, 21, 19309, 19310, 19311, 6859, 5866, 2]
// Exports: ButterflyIllocon

// Module 19308 (ButterflyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef19309 from "module_19309" /* 19309 */;
import _modDef19310 from "module_19310" /* 19310 */;
import _modDef19311 from "module_19311" /* 19311 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19309 };
obj[1] = obj2;
obj[2] = { uri: _modDef19310 };
({ uri: _modDef19310 });
obj[3] = { uri: _modDef19311 };
({ uri: _modDef19311 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ButterflyIllocon.native.tsx");

export function ButterflyIllocon(size) {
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
  obj2 = num(6859);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
