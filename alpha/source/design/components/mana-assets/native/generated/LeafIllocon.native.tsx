// Module ID: 13559
// Function ID: 13560
// Name: LeafIllocon
// Dependencies: [19, 21, 13560, 13561, 13562, 6926, 5930, 2]
// Exports: LeafIllocon

// Module 13559 (LeafIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6926 */;
import _modDef13560 from "module_13560" /* 13560 */;
import _modDef13561 from "module_13561" /* 13561 */;
import _modDef13562 from "module_13562" /* 13562 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13560 };
obj[1] = obj2;
obj[2] = { uri: _modDef13561 };
({ uri: _modDef13561 });
obj[3] = { uri: _modDef13562 };
({ uri: _modDef13562 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/LeafIllocon.native.tsx");

export function LeafIllocon(size) {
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
  obj2 = num(6926);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
