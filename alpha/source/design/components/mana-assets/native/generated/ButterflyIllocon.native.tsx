// Module ID: 19145
// Function ID: 19146
// Name: ButterflyIllocon
// Dependencies: [19, 21, 19146, 19147, 19148, 6899, 5903, 2]
// Exports: ButterflyIllocon

// Module 19145 (ButterflyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef19146 from "module_19146" /* 19146 */;
import _modDef19147 from "module_19147" /* 19147 */;
import _modDef19148 from "module_19148" /* 19148 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19146 };
obj[1] = obj2;
obj[2] = { uri: _modDef19147 };
({ uri: _modDef19147 });
obj[3] = { uri: _modDef19148 };
({ uri: _modDef19148 });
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
  obj2 = num(6899);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
