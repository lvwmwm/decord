// Module ID: 20496
// Function ID: 20497
// Name: PlaneIllocon
// Dependencies: [19, 21, 20497, 13533, 20498, 7319, 5788, 2]
// Exports: PlaneIllocon

// Module 20496 (PlaneIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5788 */;
import react_native from "react-native" /* 7319 */;
import _modDef13533 from "module_13533" /* 13533 */;
import _modDef20497 from "module_20497" /* 20497 */;
import _modDef20498 from "module_20498" /* 20498 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20497 };
obj[1] = obj2;
obj[2] = { uri: _modDef13533 };
({ uri: _modDef13533 });
obj[3] = { uri: _modDef20498 };
({ uri: _modDef20498 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PlaneIllocon.native.tsx");

export function PlaneIllocon(size) {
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
  obj2 = num(7319);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
