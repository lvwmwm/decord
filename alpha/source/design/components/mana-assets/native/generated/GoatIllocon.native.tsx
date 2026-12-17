// Module ID: 19529
// Function ID: 19530
// Name: GoatIllocon
// Dependencies: [19, 21, 19530, 19531, 19532, 7042, 6042, 2]
// Exports: GoatIllocon

// Module 19529 (GoatIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _modDef19530 from "module_19530" /* 19530 */;
import _modDef19531 from "module_19531" /* 19531 */;
import _modDef19532 from "module_19532" /* 19532 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19530 };
obj[1] = obj2;
obj[2] = { uri: _modDef19531 };
({ uri: _modDef19531 });
obj[3] = { uri: _modDef19532 };
({ uri: _modDef19532 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GoatIllocon.native.tsx");

export function GoatIllocon(size) {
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
