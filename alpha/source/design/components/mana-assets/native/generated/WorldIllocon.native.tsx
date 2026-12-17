// Module ID: 13931
// Function ID: 13932
// Name: WorldIllocon
// Dependencies: [19, 21, 13932, 13933, 13934, 7042, 6042, 2]
// Exports: WorldIllocon

// Module 13931 (WorldIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _modDef13932 from "module_13932" /* 13932 */;
import _modDef13933 from "module_13933" /* 13933 */;
import _modDef13934 from "module_13934" /* 13934 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13932 };
obj[1] = obj2;
obj[2] = { uri: _modDef13933 };
({ uri: _modDef13933 });
obj[3] = { uri: _modDef13934 };
({ uri: _modDef13934 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WorldIllocon.native.tsx");

export function WorldIllocon(size) {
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
