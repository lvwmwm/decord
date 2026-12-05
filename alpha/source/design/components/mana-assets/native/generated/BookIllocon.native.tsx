// Module ID: 13610
// Function ID: 13611
// Name: BookIllocon
// Dependencies: [19, 21, 13611, 13612, 13613, 6899, 5903, 2]
// Exports: BookIllocon

// Module 13610 (BookIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef13611 from "module_13611" /* 13611 */;
import _modDef13612 from "module_13612" /* 13612 */;
import _modDef13613 from "module_13613" /* 13613 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13611 };
obj[1] = obj2;
obj[2] = { uri: _modDef13612 };
({ uri: _modDef13612 });
obj[3] = { uri: _modDef13613 };
({ uri: _modDef13613 });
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
  obj2 = num(6899);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
