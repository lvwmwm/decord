// Module ID: 19384
// Function ID: 19385
// Name: SpiderIllocon
// Dependencies: [19, 21, 19385, 19386, 19387, 6924, 5930, 2]
// Exports: SpiderIllocon

// Module 19384 (SpiderIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6924 */;
import _modDef19385 from "module_19385" /* 19385 */;
import _modDef19386 from "module_19386" /* 19386 */;
import _modDef19387 from "module_19387" /* 19387 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19385 };
obj[1] = obj2;
obj[2] = { uri: _modDef19386 };
({ uri: _modDef19386 });
obj[3] = { uri: _modDef19387 };
({ uri: _modDef19387 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SpiderIllocon.native.tsx");

export function SpiderIllocon(size) {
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
  obj2 = num(6924);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
