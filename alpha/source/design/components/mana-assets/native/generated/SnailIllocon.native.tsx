// Module ID: 19167
// Function ID: 19168
// Name: SnailIllocon
// Dependencies: [19, 21, 19168, 19169, 19170, 6900, 5904, 2]
// Exports: SnailIllocon

// Module 19167 (SnailIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef19168 from "module_19168" /* 19168 */;
import _modDef19169 from "module_19169" /* 19169 */;
import _modDef19170 from "module_19170" /* 19170 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19168 };
obj[1] = obj2;
obj[2] = { uri: _modDef19169 };
({ uri: _modDef19169 });
obj[3] = { uri: _modDef19170 };
({ uri: _modDef19170 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SnailIllocon.native.tsx");

export function SnailIllocon(size) {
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
  obj2 = num(6900);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
