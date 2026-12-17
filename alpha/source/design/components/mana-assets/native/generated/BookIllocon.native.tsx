// Module ID: 13914
// Function ID: 13915
// Name: BookIllocon
// Dependencies: [19, 21, 13915, 13916, 13917, 7042, 6042, 2]
// Exports: BookIllocon

// Module 13914 (BookIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _modDef13915 from "module_13915" /* 13915 */;
import _modDef13916 from "module_13916" /* 13916 */;
import _modDef13917 from "module_13917" /* 13917 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13915 };
obj[1] = obj2;
obj[2] = { uri: _modDef13916 };
({ uri: _modDef13916 });
obj[3] = { uri: _modDef13917 };
({ uri: _modDef13917 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BookIllocon.native.tsx");

export function BookIllocon(size) {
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
  obj2 = num(7042);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
