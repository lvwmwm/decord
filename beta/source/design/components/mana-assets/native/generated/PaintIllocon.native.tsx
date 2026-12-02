// Module ID: 13792
// Function ID: 13793
// Name: PaintIllocon
// Dependencies: [19, 21, 13793, 13794, 13795, 7319, 5788, 2]
// Exports: PaintIllocon

// Module 13792 (PaintIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5788 */;
import react_native from "react-native" /* 7319 */;
import _modDef13793 from "module_13793" /* 13793 */;
import _modDef13794 from "module_13794" /* 13794 */;
import _modDef13795 from "module_13795" /* 13795 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13793 };
obj[1] = obj2;
obj[2] = { uri: _modDef13794 };
({ uri: _modDef13794 });
obj[3] = { uri: _modDef13795 };
({ uri: _modDef13795 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PaintIllocon.native.tsx");

export function PaintIllocon(size) {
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
