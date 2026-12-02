// Module ID: 13780
// Function ID: 13781
// Name: HeartIllocon
// Dependencies: [19, 21, 13781, 13782, 13783, 7319, 5788, 2]
// Exports: HeartIllocon

// Module 13780 (HeartIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5788 */;
import react_native from "react-native" /* 7319 */;
import _modDef13781 from "module_13781" /* 13781 */;
import _modDef13782 from "module_13782" /* 13782 */;
import _modDef13783 from "module_13783" /* 13783 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13781 };
obj[1] = obj2;
obj[2] = { uri: _modDef13782 };
({ uri: _modDef13782 });
obj[3] = { uri: _modDef13783 };
({ uri: _modDef13783 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/HeartIllocon.native.tsx");

export function HeartIllocon(size) {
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
